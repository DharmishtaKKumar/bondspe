.class Lcom/rnbiometrics/ReactNativeBiometrics$1;
.super Ljava/lang/Object;
.source "ReactNativeBiometrics.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/rnbiometrics/ReactNativeBiometrics;->createSignature(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/rnbiometrics/ReactNativeBiometrics;

.field final synthetic val$params:Lcom/facebook/react/bridge/ReadableMap;

.field final synthetic val$promise:Lcom/facebook/react/bridge/Promise;


# direct methods
.method constructor <init>(Lcom/rnbiometrics/ReactNativeBiometrics;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 151
    iput-object p1, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->this$0:Lcom/rnbiometrics/ReactNativeBiometrics;

    iput-object p2, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    iput-object p3, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 8

    .line 155
    :try_start_0
    iget-object v0, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    const-string v1, "promptMessage"

    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 156
    iget-object v1, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    const-string v2, "payload"

    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    .line 157
    iget-object v2, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    const-string v3, "cancelButtonText"

    invoke-interface {v2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    .line 158
    iget-object v3, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    const-string v4, "allowDeviceCredentials"

    invoke-interface {v3, v4}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v3

    const-string v4, "SHA256withRSA"

    .line 160
    invoke-static {v4}, Ljava/security/Signature;->getInstance(Ljava/lang/String;)Ljava/security/Signature;

    move-result-object v4

    const-string v5, "AndroidKeyStore"

    .line 161
    invoke-static {v5}, Ljava/security/KeyStore;->getInstance(Ljava/lang/String;)Ljava/security/KeyStore;

    move-result-object v5

    const/4 v6, 0x0

    .line 162
    invoke-virtual {v5, v6}, Ljava/security/KeyStore;->load(Ljava/security/KeyStore$LoadStoreParameter;)V

    .line 164
    iget-object v7, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->this$0:Lcom/rnbiometrics/ReactNativeBiometrics;

    iget-object v7, v7, Lcom/rnbiometrics/ReactNativeBiometrics;->biometricKeyAlias:Ljava/lang/String;

    invoke-virtual {v5, v7, v6}, Ljava/security/KeyStore;->getKey(Ljava/lang/String;[C)Ljava/security/Key;

    move-result-object v5

    check-cast v5, Ljava/security/PrivateKey;

    .line 165
    invoke-virtual {v4, v5}, Ljava/security/Signature;->initSign(Ljava/security/PrivateKey;)V

    .line 167
    new-instance v5, Landroidx/biometric/BiometricPrompt$CryptoObject;

    invoke-direct {v5, v4}, Landroidx/biometric/BiometricPrompt$CryptoObject;-><init>(Ljava/security/Signature;)V

    .line 169
    new-instance v4, Lcom/rnbiometrics/CreateSignatureCallback;

    iget-object v6, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-direct {v4, v6, v1}, Lcom/rnbiometrics/CreateSignatureCallback;-><init>(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 170
    iget-object v1, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->this$0:Lcom/rnbiometrics/ReactNativeBiometrics;

    invoke-static {v1}, Lcom/rnbiometrics/ReactNativeBiometrics;->access$000(Lcom/rnbiometrics/ReactNativeBiometrics;)Landroid/app/Activity;

    move-result-object v1

    check-cast v1, Landroidx/fragment/app/FragmentActivity;

    .line 171
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    move-result-object v6

    .line 172
    new-instance v7, Landroidx/biometric/BiometricPrompt;

    invoke-direct {v7, v1, v6, v4}, Landroidx/biometric/BiometricPrompt;-><init>(Landroidx/fragment/app/FragmentActivity;Ljava/util/concurrent/Executor;Landroidx/biometric/BiometricPrompt$AuthenticationCallback;)V

    .line 174
    iget-object v1, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->this$0:Lcom/rnbiometrics/ReactNativeBiometrics;

    invoke-static {v1, v0, v2, v3}, Lcom/rnbiometrics/ReactNativeBiometrics;->access$100(Lcom/rnbiometrics/ReactNativeBiometrics;Ljava/lang/String;Ljava/lang/String;Z)Landroidx/biometric/BiometricPrompt$PromptInfo;

    move-result-object v0

    invoke-virtual {v7, v0, v5}, Landroidx/biometric/BiometricPrompt;->authenticate(Landroidx/biometric/BiometricPrompt$PromptInfo;Landroidx/biometric/BiometricPrompt$CryptoObject;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    :catch_0
    move-exception v0

    .line 176
    iget-object v1, p0, Lcom/rnbiometrics/ReactNativeBiometrics$1;->val$promise:Lcom/facebook/react/bridge/Promise;

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "Error signing payload: "

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    const-string v4, "Error generating signature: "

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-interface {v1, v2, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    :goto_0
    return-void
.end method
