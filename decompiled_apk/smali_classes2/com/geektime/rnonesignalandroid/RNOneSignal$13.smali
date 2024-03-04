.class Lcom/geektime/rnonesignalandroid/RNOneSignal$13;
.super Lcom/onesignal/OSInAppMessageLifecycleHandler;
.source "RNOneSignal.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/geektime/rnonesignalandroid/RNOneSignal;->setInAppMessageLifecycleHandler()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;


# direct methods
.method constructor <init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;)V
    .locals 0

    .line 733
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$13;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-direct {p0}, Lcom/onesignal/OSInAppMessageLifecycleHandler;-><init>()V

    return-void
.end method


# virtual methods
.method public onDidDismissInAppMessage(Lcom/onesignal/OSInAppMessage;)V
    .locals 2

    .line 751
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$13;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    .line 752
    invoke-virtual {p1}, Lcom/onesignal/OSInAppMessage;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v1, "OneSignal-inAppMessageDidDismiss"

    .line 751
    invoke-static {v0, v1, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$300(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public onDidDisplayInAppMessage(Lcom/onesignal/OSInAppMessage;)V
    .locals 2

    .line 741
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$13;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    .line 742
    invoke-virtual {p1}, Lcom/onesignal/OSInAppMessage;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v1, "OneSignal-inAppMessageDidDisplay"

    .line 741
    invoke-static {v0, v1, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$300(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public onWillDismissInAppMessage(Lcom/onesignal/OSInAppMessage;)V
    .locals 2

    .line 746
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$13;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    .line 747
    invoke-virtual {p1}, Lcom/onesignal/OSInAppMessage;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v1, "OneSignal-inAppMessageWillDismiss"

    .line 746
    invoke-static {v0, v1, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$300(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public onWillDisplayInAppMessage(Lcom/onesignal/OSInAppMessage;)V
    .locals 2

    .line 736
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$13;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    .line 737
    invoke-virtual {p1}, Lcom/onesignal/OSInAppMessage;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v1, "OneSignal-inAppMessageWillDisplay"

    .line 736
    invoke-static {v0, v1, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$300(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method
