import Foundation
import UIKit
import React

@objc(UpiIntent)
class UpiIntent: NSObject {
  
  var resolve: RCTPromiseResolveBlock?
  var reject: RCTPromiseRejectBlock?

  // MARK: - Launch UPI without targeting specific app
  @objc func launchUpi(_ uri: NSString, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    print("[UpiIntent] Launching UPI with URI: \(uri)")

    guard let url = URL(string: uri as String) else {
      reject("INVALID_URI", "Invalid UPI URI", nil)
      return
    }

    if UIApplication.shared.canOpenURL(url) {
      print("[UpiIntent] ✅ canOpenURL returned true. Attempting to open.")
      UIApplication.shared.open(url, options: [:]) { success in
        if success {
          resolve("UPI_INTENT_SENT")
        } else {
          reject("OPEN_FAILED", "Failed to open UPI URL", nil)
        }
      }
    } else {
      reject("NO_APP_FOUND", "No UPI app found to handle the intent", nil)
    }
  }


func convertUPIUri(for app: String, originalUri: String) -> String? {
  switch app {
  case "gpay":
    return originalUri.replacingOccurrences(of: "upi://pay", with: "gpay://upi/pay")
  case "phonepe":
    return originalUri.replacingOccurrences(of: "upi://pay", with: "phonepe://pay")
  case "paytmmp":
    return originalUri.replacingOccurrences(of: "upi://pay", with: "paytmmp://pay")
  default:
    return nil
  }
}


  // MARK: - Launch UPI targeting specific app
@objc(launchApp:packageName:resolver:rejecter:)
func launchApp(_ uri: NSString, packageName: NSString?, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    print("[UpiIntent] Launching UPI with specific package: \(packageName ?? "nil")")
    print("[UpiIntent] URI: \(uri)")

    guard var uriString = uri as String?, let pkg = packageName as String? else {
        reject("INVALID_INPUT", "Invalid URI or Package", nil)
        return
    }

    if pkg != "other", pkg != "upi", uriString.hasPrefix("upi://") {
      if pkg == "gpay" {
        uriString = uriString.replacingOccurrences(of: "upi://", with: "gpay://upi/")
      } else {
        uriString = uriString.replacingOccurrences(of: "upi://", with: "\(pkg)://")
      }
       
    }

    guard let finalUrl = URL(string: uriString) else {
        reject("INVALID_URI", "Could not create URL from: \(uriString)", nil)
        return
    }

    if UIApplication.shared.canOpenURL(finalUrl) {
        UIApplication.shared.open(finalUrl, options: [:]) { success in
            if success {
                resolve("UPI_INTENT_SENT")
            } else {
                reject("OPEN_FAILED", "Failed to open app with URI: \(finalUrl)", nil)
            }
        }
    } else {
        reject("APP_NOT_INSTALLED", "App for \(pkg) is not installed or can't handle URI", nil)
    }
}

  // MARK: - Get list of available UPI apps
  @objc func getInstalledUpiApps(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    let upiSchemes = [
      "paytmmp",          // Paytm
      "gpay",             // Google Pay
      "phonepe",          // PhonePe
      "amazonpay",        // Amazon Pay
      "bhim"              // BHIM
    ]

    var availableApps: [String] = []

    print("[UpiIntent] 🔍 Checking installed UPI apps:")

    for scheme in upiSchemes {
      if let url = URL(string: "\(scheme)://") {
        let canOpen = UIApplication.shared.canOpenURL(url)
        if canOpen {
          availableApps.append(scheme)
        }
      }
    }
    resolve(availableApps)
  }
}
