package com.indexfundssahihai

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.WritableNativeMap

class NativeRootDetectionModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val detector = NativeRootDetector()

    override fun getName(): String = "NativeRootDetection"

    @ReactMethod
    fun checkDevice(promise: Promise) {
        try {
            val isRooted = detector.nativeIsRooted()
            val isHooked = detector.nativeIsHooked()
            val threatScore = detector.nativeGetThreatScore()

            val result = WritableNativeMap()
            result.putBoolean("isRooted", isRooted)
            result.putBoolean("isHooked", isHooked)
            result.putInt("threatScore", threatScore)
            result.putBoolean("isSafe", !isRooted && !isHooked)

            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("NATIVE_DETECTION_ERROR", e.message, e)
        }
    }
}
