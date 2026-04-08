# Add project specific ProGuard rules here.

# ==========================================
# React Native
# ==========================================
-keep,allowobfuscation @interface com.facebook.proguard.annotations.DoNotStrip
-keep,allowobfuscation @interface com.facebook.proguard.annotations.KeepGettersAndSetters
-keep @com.facebook.proguard.annotations.DoNotStrip class *
-keepclassmembers class * {
    @com.facebook.proguard.annotations.DoNotStrip *;
    @com.facebook.proguard.annotations.KeepGettersAndSetters *;
}
-keepclassmembers class * {
    @com.facebook.react.uimanager.annotations.ReactProp <methods>;
}
-dontwarn com.facebook.react.**

# Hermes
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }

# ==========================================
# react-native-config
# ==========================================
-keep class com.indexfundssahihai.BuildConfig { *; }

# ==========================================
# react-native-reanimated
# ==========================================
-keep class com.swmansion.reanimated.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }

# ==========================================
# react-native-svg
# ==========================================
-keep public class com.horcrux.svg.** { *; }

# ==========================================
# Firebase
# ==========================================
-keep class com.google.firebase.** { *; }
-dontwarn com.google.firebase.**
-keep class com.google.android.gms.** { *; }
-dontwarn com.google.android.gms.**

# ==========================================
# Google Play Integrity API
# ==========================================
-keep class com.google.android.play.core.integrity.** { *; }

# ==========================================
# Sentry
# ==========================================
-keep class io.sentry.** { *; }
-dontwarn io.sentry.**
-keepattributes LineNumberTable,SourceFile

# ==========================================
# OneSignal
# ==========================================
-keep class com.onesignal.** { *; }
-dontwarn com.onesignal.**

# ==========================================
# CodePush
# ==========================================
-keep class com.microsoft.codepush.** { *; }

# ==========================================
# react-native-encrypted-storage
# ==========================================
-keep class com.emeraldsanto.encryptedstorage.** { *; }

# ==========================================
# react-native-device-info
# ==========================================
-keep class com.android.installreferrer.api.** { *; }

# ==========================================
# JailMonkey
# ==========================================
-keep class com.gantix.JailMonkey.** { *; }

# ==========================================
# react-native-vision-camera
# ==========================================
-keep class com.mrousavy.camera.** { *; }
-dontwarn com.mrousavy.camera.**

# ==========================================
# Google Sign-In
# ==========================================
-keep class com.google.android.gms.auth.** { *; }

# ==========================================
# Custom Native Modules
# ==========================================
-keep class com.indexfundssahihai.PlayIntegrityModule { *; }
-keep class com.indexfundssahihai.PlayIntegrityPackage { *; }
-keep class com.indexfundssahihai.NativeRootDetector { *; }
-keep class com.indexfundssahihai.NativeRootDetectionModule { *; }
-keep class com.indexfundssahihai.NativeRootDetectionPackage { *; }
-keep class com.indexfundssahihai.UpiIntentModule { *; }
-keep class com.indexfundssahihai.UpiIntentPackage { *; }

# ==========================================
# Expo Modules
# ==========================================
-keep class expo.modules.** { *; }
-dontwarn expo.modules.**

# ==========================================
# OkHttp / Okio (used by axios/networking)
# ==========================================
-dontwarn okhttp3.**
-dontwarn okio.**
-keep class okhttp3.** { *; }

# ==========================================
# General
# ==========================================
-keepattributes Signature
-keepattributes *Annotation*
-keepattributes Exceptions
-dontwarn javax.annotation.**
