.class public abstract Lexpo/modules/kotlin/modules/Module;
.super Ljava/lang/Object;
.source "Module.kt"


# annotations
.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nModule.kt\nKotlin\n*S Kotlin\n*F\n+ 1 Module.kt\nexpo/modules/kotlin/modules/Module\n+ 2 fake.kt\nkotlin/jvm/internal/FakeKt\n*L\n1#1,40:1\n1#2:41\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000H\n\u0002\u0018\u0002\n\u0002\u0010\u0000\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0002\u0008\u0008\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0006\n\u0002\u0018\u0002\n\u0002\u0008\u0005\n\u0002\u0010\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0010\u000e\n\u0000\n\u0002\u0018\u0002\n\u0000\u0008&\u0018\u00002\u00020\u0001B\u0005\u00a2\u0006\u0002\u0010\u0002J\r\u0010\u001d\u001a\u00020\u001eH\u0000\u00a2\u0006\u0002\u0008\u001fJ\u0008\u0010 \u001a\u00020!H&J\u0018\u0010\"\u001a\u00020\u001e2\u0006\u0010#\u001a\u00020$2\u0008\u0010%\u001a\u0004\u0018\u00010&R\"\u0010\u0003\u001a\u0004\u0018\u00010\u0004X\u0080\u000e\u00a2\u0006\u0014\n\u0000\u0012\u0004\u0008\u0005\u0010\u0002\u001a\u0004\u0008\u0006\u0010\u0007\"\u0004\u0008\u0008\u0010\tR\u0011\u0010\n\u001a\u00020\u00048F\u00a2\u0006\u0006\u001a\u0004\u0008\u000b\u0010\u0007R\u0011\u0010\u000c\u001a\u00020\r8F\u00a2\u0006\u0006\u001a\u0004\u0008\u000e\u0010\u000fR*\u0010\u0010\u001a\u0008\u0012\u0004\u0012\u00020\r0\u00118\u0000@\u0000X\u0081.\u00a2\u0006\u0014\n\u0000\u0012\u0004\u0008\u0012\u0010\u0002\u001a\u0004\u0008\u0013\u0010\u0014\"\u0004\u0008\u0015\u0010\u0016R\u001d\u0010\u0017\u001a\u0004\u0018\u00010\u00188BX\u0082\u0084\u0002\u00a2\u0006\u000c\n\u0004\u0008\u001b\u0010\u001c\u001a\u0004\u0008\u0019\u0010\u001a\u00a8\u0006\'"
    }
    d2 = {
        "Lexpo/modules/kotlin/modules/Module;",
        "",
        "()V",
        "_appContext",
        "Lexpo/modules/kotlin/AppContext;",
        "get_appContext$expo_modules_core_release$annotations",
        "get_appContext$expo_modules_core_release",
        "()Lexpo/modules/kotlin/AppContext;",
        "set_appContext$expo_modules_core_release",
        "(Lexpo/modules/kotlin/AppContext;)V",
        "appContext",
        "getAppContext",
        "coroutineScope",
        "Lkotlinx/coroutines/CoroutineScope;",
        "getCoroutineScope",
        "()Lkotlinx/coroutines/CoroutineScope;",
        "coroutineScopeDelegate",
        "Lkotlin/Lazy;",
        "getCoroutineScopeDelegate$annotations",
        "getCoroutineScopeDelegate",
        "()Lkotlin/Lazy;",
        "setCoroutineScopeDelegate",
        "(Lkotlin/Lazy;)V",
        "moduleEventEmitter",
        "Lexpo/modules/kotlin/events/EventEmitter;",
        "getModuleEventEmitter",
        "()Lexpo/modules/kotlin/events/EventEmitter;",
        "moduleEventEmitter$delegate",
        "Lkotlin/Lazy;",
        "cleanUp",
        "",
        "cleanUp$expo_modules_core_release",
        "definition",
        "Lexpo/modules/kotlin/modules/ModuleDefinitionData;",
        "sendEvent",
        "name",
        "",
        "body",
        "Landroid/os/Bundle;",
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
.field private _appContext:Lexpo/modules/kotlin/AppContext;

.field public coroutineScopeDelegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy<",
            "+",
            "Lkotlinx/coroutines/CoroutineScope;",
            ">;"
        }
    .end annotation
.end field

.field private final moduleEventEmitter$delegate:Lkotlin/Lazy;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 13
    new-instance v0, Lexpo/modules/kotlin/modules/Module$moduleEventEmitter$2;

    invoke-direct {v0, p0}, Lexpo/modules/kotlin/modules/Module$moduleEventEmitter$2;-><init>(Lexpo/modules/kotlin/modules/Module;)V

    check-cast v0, Lkotlin/jvm/functions/Function0;

    invoke-static {v0}, Lkotlin/LazyKt;->lazy(Lkotlin/jvm/functions/Function0;)Lkotlin/Lazy;

    move-result-object v0

    iput-object v0, p0, Lexpo/modules/kotlin/modules/Module;->moduleEventEmitter$delegate:Lkotlin/Lazy;

    return-void
.end method

.method public static synthetic getCoroutineScopeDelegate$annotations()V
    .locals 0

    return-void
.end method

.method private final getModuleEventEmitter()Lexpo/modules/kotlin/events/EventEmitter;
    .locals 1

    .line 13
    iget-object v0, p0, Lexpo/modules/kotlin/modules/Module;->moduleEventEmitter$delegate:Lkotlin/Lazy;

    invoke-interface {v0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lexpo/modules/kotlin/events/EventEmitter;

    return-object v0
.end method

.method public static synthetic get_appContext$expo_modules_core_release$annotations()V
    .locals 0

    return-void
.end method


# virtual methods
.method public final cleanUp$expo_modules_core_release()V
    .locals 4

    .line 30
    invoke-virtual {p0}, Lexpo/modules/kotlin/modules/Module;->getCoroutineScopeDelegate()Lkotlin/Lazy;

    move-result-object v0

    invoke-interface {v0}, Lkotlin/Lazy;->isInitialized()Z

    move-result v0

    if-eqz v0, :cond_0

    .line 31
    invoke-virtual {p0}, Lexpo/modules/kotlin/modules/Module;->getCoroutineScope()Lkotlinx/coroutines/CoroutineScope;

    move-result-object v0

    new-instance v1, Lexpo/modules/core/errors/ModuleDestroyedException;

    const/4 v2, 0x1

    const/4 v3, 0x0

    invoke-direct {v1, v3, v2, v3}, Lexpo/modules/core/errors/ModuleDestroyedException;-><init>(Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    check-cast v1, Ljava/util/concurrent/CancellationException;

    invoke-static {v0, v1}, Lkotlinx/coroutines/CoroutineScopeKt;->cancel(Lkotlinx/coroutines/CoroutineScope;Ljava/util/concurrent/CancellationException;)V

    :cond_0
    return-void
.end method

.method public abstract definition()Lexpo/modules/kotlin/modules/ModuleDefinitionData;
.end method

.method public final getAppContext()Lexpo/modules/kotlin/AppContext;
    .locals 2

    .line 16
    iget-object v0, p0, Lexpo/modules/kotlin/modules/Module;->_appContext:Lexpo/modules/kotlin/AppContext;

    if-eqz v0, :cond_0

    return-object v0

    :cond_0
    new-instance v0, Ljava/lang/IllegalArgumentException;

    const-string v1, "The module wasn\'t created! You can\'t access the app context."

    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw v0
.end method

.method public final getCoroutineScope()Lkotlinx/coroutines/CoroutineScope;
    .locals 1

    .line 21
    invoke-virtual {p0}, Lexpo/modules/kotlin/modules/Module;->getCoroutineScopeDelegate()Lkotlin/Lazy;

    move-result-object v0

    invoke-interface {v0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lkotlinx/coroutines/CoroutineScope;

    return-object v0
.end method

.method public final getCoroutineScopeDelegate()Lkotlin/Lazy;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/Lazy<",
            "Lkotlinx/coroutines/CoroutineScope;",
            ">;"
        }
    .end annotation

    .line 20
    iget-object v0, p0, Lexpo/modules/kotlin/modules/Module;->coroutineScopeDelegate:Lkotlin/Lazy;

    if-eqz v0, :cond_0

    return-object v0

    :cond_0
    const-string v0, "coroutineScopeDelegate"

    invoke-static {v0}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    const/4 v0, 0x0

    return-object v0
.end method

.method public final get_appContext$expo_modules_core_release()Lexpo/modules/kotlin/AppContext;
    .locals 1

    .line 11
    iget-object v0, p0, Lexpo/modules/kotlin/modules/Module;->_appContext:Lexpo/modules/kotlin/AppContext;

    return-object v0
.end method

.method public final sendEvent(Ljava/lang/String;Landroid/os/Bundle;)V
    .locals 1

    const-string v0, "name"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 24
    invoke-direct {p0}, Lexpo/modules/kotlin/modules/Module;->getModuleEventEmitter()Lexpo/modules/kotlin/events/EventEmitter;

    move-result-object v0

    if-nez v0, :cond_0

    goto :goto_0

    :cond_0
    invoke-interface {v0, p1, p2}, Lexpo/modules/kotlin/events/EventEmitter;->emit(Ljava/lang/String;Landroid/os/Bundle;)V

    :goto_0
    return-void
.end method

.method public final setCoroutineScopeDelegate(Lkotlin/Lazy;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/Lazy<",
            "+",
            "Lkotlinx/coroutines/CoroutineScope;",
            ">;)V"
        }
    .end annotation

    const-string v0, "<set-?>"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 20
    iput-object p1, p0, Lexpo/modules/kotlin/modules/Module;->coroutineScopeDelegate:Lkotlin/Lazy;

    return-void
.end method

.method public final set_appContext$expo_modules_core_release(Lexpo/modules/kotlin/AppContext;)V
    .locals 0

    .line 11
    iput-object p1, p0, Lexpo/modules/kotlin/modules/Module;->_appContext:Lexpo/modules/kotlin/AppContext;

    return-void
.end method
