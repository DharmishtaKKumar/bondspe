.class Lcom/geektime/rnonesignalandroid/RNOneSignal$1;
.super Ljava/lang/Object;
.source "RNOneSignal.java"

# interfaces
.implements Lcom/onesignal/OneSignal$OSSetLanguageCompletionHandler;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/geektime/rnonesignalandroid/RNOneSignal;->setLanguage(Ljava/lang/String;Lcom/facebook/react/bridge/Callback;Lcom/facebook/react/bridge/Callback;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final callbackArr:[Lcom/facebook/react/bridge/Callback;

.field final synthetic this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

.field final synthetic val$failureCallback:Lcom/facebook/react/bridge/Callback;

.field final synthetic val$successCallback:Lcom/facebook/react/bridge/Callback;


# direct methods
.method constructor <init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;Lcom/facebook/react/bridge/Callback;Lcom/facebook/react/bridge/Callback;)V
    .locals 1

    .line 292
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    iput-object p2, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->val$successCallback:Lcom/facebook/react/bridge/Callback;

    iput-object p3, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->val$failureCallback:Lcom/facebook/react/bridge/Callback;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    const/4 p1, 0x2

    new-array p1, p1, [Lcom/facebook/react/bridge/Callback;

    const/4 v0, 0x0

    aput-object p2, p1, v0

    const/4 p2, 0x1

    aput-object p3, p1, p2

    .line 293
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->callbackArr:[Lcom/facebook/react/bridge/Callback;

    return-void
.end method


# virtual methods
.method public onFailure(Lcom/onesignal/OneSignal$OSLanguageError;)V
    .locals 4

    .line 309
    :try_start_0
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x1

    aget-object v0, v0, v1

    if-eqz v0, :cond_1

    .line 310
    invoke-virtual {p1}, Lcom/onesignal/OneSignal$OSLanguageError;->getMessage()Ljava/lang/String;

    move-result-object p1

    if-nez p1, :cond_0

    const-string p1, "Failed to set language."

    .line 314
    :cond_0
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->callbackArr:[Lcom/facebook/react/bridge/Callback;

    aget-object v0, v0, v1

    new-array v2, v1, [Ljava/lang/Object;

    iget-object v3, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-static {v3, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$000(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const/4 v3, 0x0

    aput-object p1, v2, v3

    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 315
    iget-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v0, 0x0

    aput-object v0, p1, v3

    .line 316
    aput-object v0, p1, v1
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    :catch_0
    move-exception p1

    .line 319
    invoke-virtual {p1}, Lorg/json/JSONException;->printStackTrace()V

    :cond_1
    :goto_0
    return-void
.end method

.method public onSuccess(Ljava/lang/String;)V
    .locals 4

    .line 296
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aget-object v2, v0, v1

    if-eqz v2, :cond_1

    if-nez p1, :cond_0

    const-string p1, "{\'success\' : \'true\', \'message\' : \'Successfully set language.\'}"

    .line 300
    :cond_0
    aget-object v0, v0, v1

    const/4 v2, 0x1

    new-array v3, v2, [Ljava/lang/Object;

    aput-object p1, v3, v1

    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 301
    iget-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;->callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v0, 0x0

    aput-object v0, p1, v1

    .line 302
    aput-object v0, p1, v2

    :cond_1
    return-void
.end method
