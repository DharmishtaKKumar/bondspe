#include <jni.h>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sys/stat.h>
#include <sys/socket.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <dirent.h>
#include <fstream>
#include <sstream>

// ============================================================
// 1. Root Detection — File system checks (cannot be hooked
//    like Java's File.exists() was in the VAPT bypass)
// ============================================================

static bool checkSuBinaryExists() {
    const char *paths[] = {
        "/system/bin/su",
        "/system/xbin/su",
        "/sbin/su",
        "/data/local/bin/su",
        "/data/local/xbin/su",
        "/system/sd/xbin/su",
        "/system/bin/failsafe/su",
        "/data/local/su",
        "/su/bin/su",
        "/system/app/Superuser.apk",
        "/system/etc/.installed_su_daemon",
        "/dev/com.koushikdutta.superuser.daemon/",
        nullptr
    };

    struct stat sb;
    for (int i = 0; paths[i] != nullptr; i++) {
        if (stat(paths[i], &sb) == 0) {
            return true;
        }
    }
    return false;
}

static bool checkMagiskPresence() {
    const char *paths[] = {
        "/sbin/.magisk",
        "/cache/.disable_magisk",
        "/dev/.magisk.unblock",
        "/data/adb/magisk",
        "/data/adb/magisk.img",
        "/data/adb/magisk.db",
        nullptr
    };

    struct stat sb;
    for (int i = 0; paths[i] != nullptr; i++) {
        if (stat(paths[i], &sb) == 0) {
            return true;
        }
    }
    return false;
}

// ============================================================
// 2. Root Detection — Writable system partitions
// ============================================================

static bool checkSystemWritable() {
    std::ifstream mounts("/proc/mounts");
    if (!mounts.is_open()) return false;

    std::string line;
    while (std::getline(mounts, line)) {
        if (line.find("/system") != std::string::npos &&
            line.find("rw") != std::string::npos) {
            return true;
        }
    }
    return false;
}

// ============================================================
// 3. Root Detection — Dangerous properties
// ============================================================

static bool checkDangerousProps() {
    FILE *fp = popen("getprop ro.build.tags", "r");
    if (fp == nullptr) return false;

    char buffer[256];
    bool dangerous = false;
    if (fgets(buffer, sizeof(buffer), fp) != nullptr) {
        if (strstr(buffer, "test-keys") != nullptr) {
            dangerous = true;
        }
    }
    pclose(fp);

    // Check ro.debuggable
    fp = popen("getprop ro.debuggable", "r");
    if (fp != nullptr) {
        if (fgets(buffer, sizeof(buffer), fp) != nullptr) {
            if (strstr(buffer, "1") != nullptr) {
                dangerous = true;
            }
        }
        pclose(fp);
    }

    return dangerous;
}

// ============================================================
// 4. Anti-Instrumentation — Frida detection via /proc/self/maps
//    (VAPT Fix 3: This runs in native C, not Java — Frida
//    cannot easily hook native stat/fopen calls)
// ============================================================

static bool checkFridaInMaps() {
    std::ifstream maps("/proc/self/maps");
    if (!maps.is_open()) return false;

    std::string line;
    while (std::getline(maps, line)) {
        if (line.find("frida") != std::string::npos ||
            line.find("gadget") != std::string::npos ||
            line.find("linjector") != std::string::npos) {
            return true;
        }
    }
    return false;
}

// ============================================================
// 5. Anti-Instrumentation — Frida default port detection
//    (Frida server listens on 27042 by default)
// ============================================================

static bool checkFridaPort() {
    struct sockaddr_in addr;
    int sock = socket(AF_INET, SOCK_STREAM, 0);
    if (sock < 0) return false;

    memset(&addr, 0, sizeof(addr));
    addr.sin_family = AF_INET;
    addr.sin_port = htons(27042);
    inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);

    // Set a short timeout for the connection attempt
    struct timeval tv;
    tv.tv_sec = 1;
    tv.tv_usec = 0;
    setsockopt(sock, SOL_SOCKET, SO_SNDTIMEO, &tv, sizeof(tv));

    int result = connect(sock, (struct sockaddr *)&addr, sizeof(addr));
    close(sock);

    // If connect succeeds, Frida server is likely running
    return (result == 0);
}

// ============================================================
// 6. Anti-Instrumentation — Xposed framework detection
// ============================================================

static bool checkXposedInMaps() {
    std::ifstream maps("/proc/self/maps");
    if (!maps.is_open()) return false;

    std::string line;
    while (std::getline(maps, line)) {
        if (line.find("XposedBridge") != std::string::npos ||
            line.find("xposed") != std::string::npos ||
            line.find("substrate") != std::string::npos ||
            line.find("LSPosed") != std::string::npos ||
            line.find("EdXposed") != std::string::npos) {
            return true;
        }
    }
    return false;
}

// ============================================================
// 7. Anti-Instrumentation — Detect common hooking libraries
//    via /proc/self/status (TracerPid check)
// ============================================================

static bool checkDebuggerAttached() {
    std::ifstream status("/proc/self/status");
    if (!status.is_open()) return false;

    std::string line;
    while (std::getline(status, line)) {
        if (line.find("TracerPid") != std::string::npos) {
            int pid = 0;
            sscanf(line.c_str(), "TracerPid:\t%d", &pid);
            return (pid != 0);
        }
    }
    return false;
}

// ============================================================
// JNI Exports — Called from Kotlin/Java via JNI bridge
// ============================================================

extern "C" {

JNIEXPORT jboolean JNICALL
Java_com_indexfundssahihai_NativeRootDetector_nativeIsRooted(JNIEnv *env, jobject thiz) {
    return (jboolean)(
        checkSuBinaryExists() ||
        checkMagiskPresence() ||
        checkSystemWritable() ||
        checkDangerousProps()
    );
}

JNIEXPORT jboolean JNICALL
Java_com_indexfundssahihai_NativeRootDetector_nativeIsHooked(JNIEnv *env, jobject thiz) {
    return (jboolean)(
        checkFridaInMaps() ||
        checkFridaPort() ||
        checkXposedInMaps() ||
        checkDebuggerAttached()
    );
}

JNIEXPORT jint JNICALL
Java_com_indexfundssahihai_NativeRootDetector_nativeGetThreatScore(JNIEnv *env, jobject thiz) {
    int score = 0;

    if (checkSuBinaryExists())    score += 20;
    if (checkMagiskPresence())    score += 20;
    if (checkSystemWritable())    score += 15;
    if (checkDangerousProps())    score += 10;
    if (checkFridaInMaps())       score += 25;
    if (checkFridaPort())         score += 25;
    if (checkXposedInMaps())      score += 20;
    if (checkDebuggerAttached())  score += 15;

    return (jint)score;
}

} // extern "C"
