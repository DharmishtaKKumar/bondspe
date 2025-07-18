const fs = require('fs');
const path = require('path');

// Script 1: Modify RNFetchBlobReq.java
const filePath = path.join(__dirname, 'node_modules', 'rn-fetch-blob', 'android', 'src', 'main', 'java', 'com', 'RNFetchBlob', 'RNFetchBlobReq.java');

fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
        return console.log(`Error reading file: ${err}`);
    }

    const oldCode = 'appCtx.registerReceiver(this, new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE));';
    const newCode = `if (Build.VERSION.SDK_INT >= 34 && appCtx.getApplicationInfo().targetSdkVersion >= 34) {
                  appCtx.registerReceiver(this, new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE), Context.RECEIVER_EXPORTED);
                } else {
                  appCtx.registerReceiver(this, new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE));
                }`;

    if (data.includes(oldCode)) {
        const result = data.replace(oldCode, newCode);

        fs.writeFile(filePath, result, 'utf8', (err) => {
            if (err) return console.log(`Error writing file: ${err}`);
            console.log('File successfully updated');
        });
    } else {
        console.log('Old code not found, file unchanged');
    }
});