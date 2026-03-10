package com.indexfundssahihai

import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import com.facebook.react.bridge.*
import org.json.JSONArray

class UpiIntentModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext), ActivityEventListener {

    companion object {
        private const val UPI_PAYMENT_REQUEST = 12345
    }

    private var mPromise: Promise? = null

    init {
        reactContext.addActivityEventListener(this)
    }

    override fun getName(): String = "UpiIntent"

    @ReactMethod
    fun launchUpi(uri: String, promise: Promise) {
        val activity = getCurrentActivity()
        if (activity == null) {
            promise.reject("ACTIVITY_NULL", "Current activity is null")
            return
        }

        try {
            mPromise = promise
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(uri))
            intent.setPackage(null)
            val chooser = Intent.createChooser(intent, "Pay with")
            activity.startActivityForResult(chooser, UPI_PAYMENT_REQUEST)
        } catch (e: Exception) {
            mPromise = null
            promise.reject("UPI_INTENT_FAILED", e.message)
        }
    }

    @ReactMethod
    fun launchApp(uri: String, packageName: String?, promise: Promise) {
        val activity = getCurrentActivity()
        if (activity == null) {
            promise.reject("ACTIVITY_NULL", "Current activity is null")
            return
        }

        try {
            mPromise = promise
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(uri))

            if (!packageName.isNullOrEmpty() && packageName != "other") {
                intent.setPackage(packageName)
            }

            val chooser = Intent.createChooser(intent, "Pay with")
            activity.startActivityForResult(chooser, UPI_PAYMENT_REQUEST)
        } catch (e: Exception) {
            mPromise = null
            promise.reject("UPI_INTENT_FAILED", e.message)
        }
    }

    override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == UPI_PAYMENT_REQUEST && mPromise != null) {
            val response = data?.getStringExtra("response") ?: "no_response"
            mPromise?.resolve(response)
            mPromise = null
        }
    }

    override fun onNewIntent(intent: Intent) {}

    @ReactMethod
    fun getInstalledUpiApps(promise: Promise) {
        try {
            val installedApps = JSONArray()

            for (upiApp in UpiApp.values()) {
                val packageName = upiApp.packageName
                if (packageName.isNotEmpty() && isAppInstalled(packageName)) {
                    installedApps.put(packageName)
                }
            }

            promise.resolve(installedApps.toString())
        } catch (e: Exception) {
            promise.reject("UPI_APPS_ERROR", e.message)
        }
    }

    private fun isAppInstalled(packageName: String): Boolean {
        return try {
            reactApplicationContext.packageManager.getPackageInfo(packageName, PackageManager.GET_ACTIVITIES)
            true
        } catch (e: PackageManager.NameNotFoundException) {
            false
        }
    }
}
