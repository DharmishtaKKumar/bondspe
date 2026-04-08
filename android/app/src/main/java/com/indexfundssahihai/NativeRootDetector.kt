package com.indexfundssahihai

/**
 * JNI bridge to native C/C++ root detection and anti-instrumentation checks.
 * These checks run at the native layer and cannot be bypassed by hooking Java methods.
 */
class NativeRootDetector {

    companion object {
        init {
            System.loadLibrary("native_root_detection")
        }
    }

    /** Returns true if root indicators (su, Magisk, writable /system) are found */
    external fun nativeIsRooted(): Boolean

    /** Returns true if hooking frameworks (Frida, Xposed, debugger) are detected */
    external fun nativeIsHooked(): Boolean

    /** Returns a cumulative threat score (0 = clean, higher = more threats detected) */
    external fun nativeGetThreatScore(): Int
}
