.class Lcom/reactlibrary/devicenumber/DeviceNumberModule$1;
.super Lcom/facebook/react/bridge/BaseActivityEventListener;
.source "DeviceNumberModule.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/reactlibrary/devicenumber/DeviceNumberModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/reactlibrary/devicenumber/DeviceNumberModule;


# direct methods
.method constructor <init>(Lcom/reactlibrary/devicenumber/DeviceNumberModule;)V
    .locals 0

    .line 22
    iput-object p1, p0, Lcom/reactlibrary/devicenumber/DeviceNumberModule$1;->this$0:Lcom/reactlibrary/devicenumber/DeviceNumberModule;

    invoke-direct {p0}, Lcom/facebook/react/bridge/BaseActivityEventListener;-><init>()V

    return-void
.end method


# virtual methods
.method public onActivityResult(Landroid/app/Activity;IILandroid/content/Intent;)V
    .locals 0

    const/4 p1, 0x1

    if-ne p2, p1, :cond_1

    const/4 p1, -0x1

    if-ne p3, p1, :cond_0

    .line 27
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    .line 28
    invoke-virtual {p4}, Landroid/content/Intent;->getExtras()Landroid/os/Bundle;

    move-result-object p2

    const-string p3, "mobileNumber"

    invoke-virtual {p2, p3}, Landroid/os/Bundle;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p2

    invoke-interface {p1, p3, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    iget-object p2, p0, Lcom/reactlibrary/devicenumber/DeviceNumberModule$1;->this$0:Lcom/reactlibrary/devicenumber/DeviceNumberModule;

    invoke-static {p2}, Lcom/reactlibrary/devicenumber/DeviceNumberModule;->access$000(Lcom/reactlibrary/devicenumber/DeviceNumberModule;)Lcom/facebook/react/bridge/Promise;

    move-result-object p2

    invoke-interface {p2, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    goto :goto_0

    .line 31
    :cond_0
    iget-object p1, p0, Lcom/reactlibrary/devicenumber/DeviceNumberModule$1;->this$0:Lcom/reactlibrary/devicenumber/DeviceNumberModule;

    invoke-static {p1}, Lcom/reactlibrary/devicenumber/DeviceNumberModule;->access$000(Lcom/reactlibrary/devicenumber/DeviceNumberModule;)Lcom/facebook/react/bridge/Promise;

    move-result-object p1

    const-string p2, "Error"

    const-string p3, "Cancle"

    invoke-interface {p1, p2, p3}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    :cond_1
    :goto_0
    return-void
.end method
