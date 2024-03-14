.class Lcom/geektime/rnonesignalandroid/RNOneSignal$12;
.super Ljava/lang/Object;
.source "RNOneSignal.java"

# interfaces
.implements Lcom/onesignal/OneSignal$OSInAppMessageClickHandler;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/geektime/rnonesignalandroid/RNOneSignal;->setInAppMessageClickHandler()V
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

    .line 699
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$12;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public inAppMessageClicked(Lcom/onesignal/OSInAppMessageAction;)V
    .locals 2

    .line 702
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$12;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-static {v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$400(Lcom/geektime/rnonesignalandroid/RNOneSignal;)Z

    move-result v0

    if-nez v0, :cond_0

    .line 703
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$12;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-static {v0, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$502(Lcom/geektime/rnonesignalandroid/RNOneSignal;Lcom/onesignal/OSInAppMessageAction;)Lcom/onesignal/OSInAppMessageAction;

    return-void

    .line 706
    :cond_0
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$12;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-virtual {p1}, Lcom/onesignal/OSInAppMessageAction;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v1, "OneSignal-inAppMessageClicked"

    invoke-static {v0, v1, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$300(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method
