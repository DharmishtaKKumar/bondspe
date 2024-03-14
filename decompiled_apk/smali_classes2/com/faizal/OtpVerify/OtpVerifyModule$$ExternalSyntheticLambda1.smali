.class public final synthetic Lcom/faizal/OtpVerify/OtpVerifyModule$$ExternalSyntheticLambda1;
.super Ljava/lang/Object;

# interfaces
.implements Lcom/google/android/gms/tasks/OnSuccessListener;


# instance fields
.field public final synthetic f$0:Landroid/app/Activity;


# direct methods
.method public synthetic constructor <init>(Landroid/app/Activity;)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$$ExternalSyntheticLambda1;->f$0:Landroid/app/Activity;

    return-void
.end method


# virtual methods
.method public final onSuccess(Ljava/lang/Object;)V
    .locals 1

    iget-object v0, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$$ExternalSyntheticLambda1;->f$0:Landroid/app/Activity;

    check-cast p1, Landroid/app/PendingIntent;

    invoke-static {v0, p1}, Lcom/faizal/OtpVerify/OtpVerifyModule;->lambda$requestHint$0(Landroid/app/Activity;Landroid/app/PendingIntent;)V

    return-void
.end method
