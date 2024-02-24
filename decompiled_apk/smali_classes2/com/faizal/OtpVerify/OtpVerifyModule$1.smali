.class Lcom/faizal/OtpVerify/OtpVerifyModule$1;
.super Ljava/lang/Object;
.source "OtpVerifyModule.java"

# interfaces
.implements Lcom/google/android/gms/tasks/OnCanceledListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/faizal/OtpVerify/OtpVerifyModule;->requestOtp(Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/faizal/OtpVerify/OtpVerifyModule;


# direct methods
.method constructor <init>(Lcom/faizal/OtpVerify/OtpVerifyModule;)V
    .locals 0

    .line 133
    iput-object p1, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$1;->this$0:Lcom/faizal/OtpVerify/OtpVerifyModule;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onCanceled()V
    .locals 2

    .line 136
    invoke-static {}, Lcom/faizal/OtpVerify/OtpVerifyModule;->access$000()Ljava/lang/String;

    move-result-object v0

    const-string v1, "sms listener cancelled"

    invoke-static {v0, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    return-void
.end method
