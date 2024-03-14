.class public final Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;
.super Ljava/lang/Object;
.source "ViewCallbackDelegate.kt"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Ljava/lang/Object;",
        ">",
        "Ljava/lang/Object;"
    }
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u00008\n\u0002\u0018\u0002\n\u0000\n\u0002\u0010\u0000\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0010\u000b\n\u0002\u0008\u0005\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0000\u0018\u0000*\u0004\u0008\u0000\u0010\u00012\u00020\u0002B\u0015\u0012\u0006\u0010\u0003\u001a\u00020\u0004\u0012\u0006\u0010\u0005\u001a\u00020\u0006\u00a2\u0006\u0002\u0010\u0007J#\u0010\u0011\u001a\u0008\u0012\u0004\u0012\u00028\u00000\u00122\u0006\u0010\u0013\u001a\u00020\u00062\n\u0010\u0014\u001a\u0006\u0012\u0002\u0008\u00030\u0015H\u0086\u0002R\u001a\u0010\u0008\u001a\u00020\tX\u0080\u000e\u00a2\u0006\u000e\n\u0000\u001a\u0004\u0008\n\u0010\u000b\"\u0004\u0008\u000c\u0010\rR\u000e\u0010\u0003\u001a\u00020\u0004X\u0082\u0004\u00a2\u0006\u0002\n\u0000R\u001c\u0010\u000e\u001a\u0010\u0012\u000c\u0012\n \u0010*\u0004\u0018\u00010\u00060\u00060\u000fX\u0082\u0004\u00a2\u0006\u0002\n\u0000\u00a8\u0006\u0016"
    }
    d2 = {
        "Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;",
        "T",
        "",
        "type",
        "Lkotlin/reflect/KType;",
        "view",
        "Landroid/view/View;",
        "(Lkotlin/reflect/KType;Landroid/view/View;)V",
        "isValidated",
        "",
        "isValidated$expo_modules_core_release",
        "()Z",
        "setValidated$expo_modules_core_release",
        "(Z)V",
        "viewHolder",
        "Ljava/lang/ref/WeakReference;",
        "kotlin.jvm.PlatformType",
        "getValue",
        "Lexpo/modules/kotlin/callbacks/Callback;",
        "thisRef",
        "property",
        "Lkotlin/reflect/KProperty;",
        "expo-modules-core_release"
    }
    k = 0x1
    mv = {
        0x1,
        0x6,
        0x0
    }
    xi = 0x30
.end annotation


# instance fields
.field private isValidated:Z

.field private final type:Lkotlin/reflect/KType;

.field private final viewHolder:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lkotlin/reflect/KType;Landroid/view/View;)V
    .locals 1

    const-string v0, "type"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "view"

    invoke-static {p2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;->type:Lkotlin/reflect/KType;

    .line 12
    new-instance p1, Ljava/lang/ref/WeakReference;

    invoke-direct {p1, p2}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    iput-object p1, p0, Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;->viewHolder:Ljava/lang/ref/WeakReference;

    return-void
.end method


# virtual methods
.method public final getValue(Landroid/view/View;Lkotlin/reflect/KProperty;)Lexpo/modules/kotlin/callbacks/Callback;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Lkotlin/reflect/KProperty<",
            "*>;)",
            "Lexpo/modules/kotlin/callbacks/Callback<",
            "TT;>;"
        }
    .end annotation

    const-string v0, "thisRef"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string p1, "property"

    invoke-static {p2, p1}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 16
    iget-boolean p1, p0, Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;->isValidated:Z

    if-eqz p1, :cond_1

    .line 20
    iget-object p1, p0, Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;->viewHolder:Ljava/lang/ref/WeakReference;

    invoke-virtual {p1}, Ljava/lang/ref/WeakReference;->get()Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Landroid/view/View;

    if-eqz p1, :cond_0

    .line 21
    new-instance v0, Lexpo/modules/kotlin/callbacks/ViewCallback;

    invoke-interface {p2}, Lkotlin/reflect/KProperty;->getName()Ljava/lang/String;

    move-result-object p2

    iget-object v1, p0, Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;->type:Lkotlin/reflect/KType;

    invoke-direct {v0, p2, v1, p1}, Lexpo/modules/kotlin/callbacks/ViewCallback;-><init>(Ljava/lang/String;Lkotlin/reflect/KType;Landroid/view/View;)V

    check-cast v0, Lexpo/modules/kotlin/callbacks/Callback;

    return-object v0

    .line 20
    :cond_0
    new-instance p1, Ljava/lang/IllegalStateException;

    const-string p2, "Can\'t send an event from the view that is deallocated."

    invoke-direct {p1, p2}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    throw p1

    .line 17
    :cond_1
    new-instance p1, Ljava/lang/IllegalStateException;

    const-string p2, "You have to export this property as a callback in the `ViewManager`."

    invoke-direct {p1, p2}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    throw p1
.end method

.method public final isValidated$expo_modules_core_release()Z
    .locals 1

    .line 13
    iget-boolean v0, p0, Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;->isValidated:Z

    return v0
.end method

.method public final setValidated$expo_modules_core_release(Z)V
    .locals 0

    .line 13
    iput-boolean p1, p0, Lexpo/modules/kotlin/callbacks/ViewCallbackDelegate;->isValidated:Z

    return-void
.end method
