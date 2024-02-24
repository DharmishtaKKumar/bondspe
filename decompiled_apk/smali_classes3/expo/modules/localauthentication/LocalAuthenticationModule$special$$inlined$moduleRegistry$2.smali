.class public final Lexpo/modules/localauthentication/LocalAuthenticationModule$special$$inlined$moduleRegistry$2;
.super Lkotlin/jvm/internal/Lambda;
.source "ModuleRegistryDelegate.kt"

# interfaces
.implements Lkotlin/jvm/functions/Function0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lexpo/modules/localauthentication/LocalAuthenticationModule;->getCurrentActivity()Landroid/app/Activity;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lkotlin/jvm/internal/Lambda;",
        "Lkotlin/jvm/functions/Function0<",
        "Lexpo/modules/core/interfaces/ActivityProvider;",
        ">;"
    }
.end annotation

.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nModuleRegistryDelegate.kt\nKotlin\n*S Kotlin\n*F\n+ 1 ModuleRegistryDelegate.kt\nexpo/modules/core/ModuleRegistryDelegate$getFromModuleRegistry$1\n*L\n1#1,13:1\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000\u0004\n\u0002\u0008\u0007\u0010\u0000\u001a\n \u0002*\u0004\u0018\u0001H\u0001H\u0001\"\u0006\u0008\u0000\u0010\u0001\u0018\u0001H\n\u00a2\u0006\u0004\u0008\u0003\u0010\u0004\u00a8\u0006\u0006"
    }
    d2 = {
        "<anonymous>",
        "T",
        "kotlin.jvm.PlatformType",
        "invoke",
        "()Ljava/lang/Object;",
        "expo/modules/core/ModuleRegistryDelegate$getFromModuleRegistry$1",
        "expo/modules/localauthentication/LocalAuthenticationModule$moduleRegistry$$inlined$getFromModuleRegistry$1"
    }
    k = 0x3
    mv = {
        0x1,
        0x6,
        0x0
    }
    xi = 0x30
.end annotation


# instance fields
.field final synthetic this$0:Lexpo/modules/core/ModuleRegistryDelegate;


# direct methods
.method public constructor <init>(Lexpo/modules/core/ModuleRegistryDelegate;)V
    .locals 0

    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule$special$$inlined$moduleRegistry$2;->this$0:Lexpo/modules/core/ModuleRegistryDelegate;

    const/4 p1, 0x0

    invoke-direct {p0, p1}, Lkotlin/jvm/internal/Lambda;-><init>(I)V

    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lexpo/modules/core/interfaces/ActivityProvider;"
        }
    .end annotation

    .line 11
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule$special$$inlined$moduleRegistry$2;->this$0:Lexpo/modules/core/ModuleRegistryDelegate;

    invoke-virtual {v0}, Lexpo/modules/core/ModuleRegistryDelegate;->getModuleRegistry()Lexpo/modules/core/ModuleRegistry;

    move-result-object v0

    invoke-static {v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNull(Ljava/lang/Object;)V

    const-class v1, Lexpo/modules/core/interfaces/ActivityProvider;

    invoke-virtual {v0, v1}, Lexpo/modules/core/ModuleRegistry;->getModule(Ljava/lang/Class;)Ljava/lang/Object;

    move-result-object v0

    return-object v0
.end method
