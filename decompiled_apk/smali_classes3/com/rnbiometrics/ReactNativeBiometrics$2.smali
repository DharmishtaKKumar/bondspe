.class Lcom/rnbiometrics/ReactNativeBiometrics$2;
.super Ljava/lang/Object;
.source "ReactNativeBiometrics.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/rnbiometrics/ReactNativeBiometrics;->simplePrompt(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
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

    .line 212
    iput-object p1, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->this$0:Lcom/rnbiometrics/ReactNativeBiometrics;

    iput-object p2, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    iput-object p3, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 7

    .line 216
    :try_start_0
    iget-object v0, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    const-string v1, "promptMessage"

    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 217
    iget-object v1, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    const-string v2, "cancelButtonText"

    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    .line 218
    iget-object v2, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->val$params:Lcom/facebook/react/bridge/ReadableMap;

    const-string v3, "allowDeviceCredentials"

    invoke-interface {v2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v2

    .line 220
    new-instance v3, Lcom/rnbiometrics/SimplePromptCallback;

    iget-object v4, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-direct {v3, v4}, Lcom/rnbiometrics/SimplePromptCallback;-><init>(Lcom/facebook/react/bridge/Promise;)V

    .line 221
    iget-object v4, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->this$0:Lcom/rnbiometrics/ReactNativeBiometrics;

    invoke-static {v4}, Lcom/rnbiometrics/ReactNativeBiometrics;->access$200(Lcom/rnbiometrics/ReactNativeBiometrics;)Landroid/app/Activity;

    move-result-object v4

    check-cast v4, Landroidx/fragment/app/FragmentActivity;

    .line 222
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    move-result-object v5

    .line 223
    new-instance v6, Landroidx/biometric/BiometricPrompt;

    invoke-direct {v6, v4, v5, v3}, Landroidx/biometric/BiometricPrompt;-><init>(Landroidx/fragment/app/FragmentActivity;Ljava/util/concurrent/Executor;Landroidx/biometric/BiometricPrompt$AuthenticationCallback;)V

    .line 225
    iget-object v3, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->this$0:Lcom/rnbiometrics/ReactNativeBiometrics;

    invoke-static {v3, v0, v1, v2}, Lcom/rnbiometrics/ReactNativeBiometrics;->access$100(Lcom/rnbiometrics/ReactNativeBiometrics;Ljava/lang/String;Ljava/lang/String;Z)Landroidx/biometric/BiometricPrompt$PromptInfo;

    move-result-object v0

    invoke-virtual {v6, v0}, Landroidx/biometric/BiometricPrompt;->authenticate(Landroidx/biometric/BiometricPrompt$PromptInfo;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    :catch_0
    move-exception v0

    .line 227
    iget-object v1, p0, Lcom/rnbiometrics/ReactNativeBiometrics$2;->val$promise:Lcom/facebook/react/bridge/Promise;

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "Error displaying local biometric prompt: "

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v4

    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-interface {v1, v2, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    :goto_0
    return-void
.end method
