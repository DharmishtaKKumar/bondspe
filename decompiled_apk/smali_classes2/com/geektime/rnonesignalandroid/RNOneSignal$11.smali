.class Lcom/geektime/rnonesignalandroid/RNOneSignal$11;
.super Ljava/lang/Object;
.source "RNOneSignal.java"

# interfaces
.implements Lcom/onesignal/OneSignal$OSNotificationWillShowInForegroundHandler;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/geektime/rnonesignalandroid/RNOneSignal;->setNotificationWillShowInForegroundHandler()V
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

    .line 628
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$11;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public notificationWillShowInForeground(Lcom/onesignal/OSNotificationReceivedEvent;)V
    .locals 3

    .line 631
    invoke-virtual {p1}, Lcom/onesignal/OSNotificationReceivedEvent;->getNotification()Lcom/onesignal/OSNotification;

    move-result-object v0

    .line 632
    invoke-virtual {v0}, Lcom/onesignal/OSNotification;->getNotificationId()Ljava/lang/String;

    move-result-object v1

    .line 633
    iget-object v2, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$11;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-static {v2}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$200(Lcom/geektime/rnonesignalandroid/RNOneSignal;)Ljava/util/HashMap;

    move-result-object v2

    invoke-virtual {v2, v1, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 635
    iget-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$11;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-virtual {v0}, Lcom/onesignal/OSNotification;->toJSONObject()Lorg/json/JSONObject;

    move-result-object v0

    invoke-static {v0}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object v0

    const-string v1, "OneSignal-notificationWillShowInForeground"

    invoke-static {p1, v1, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$300(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method
