.class public final Lexpo/modules/kotlin/ModuleHolder;
.super Ljava/lang/Object;
.source "ModuleHolder.kt"


# annotations
.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nModuleHolder.kt\nKotlin\n*S Kotlin\n*F\n+ 1 ModuleHolder.kt\nexpo/modules/kotlin/ModuleHolder\n+ 2 ExceptionDecorator.kt\nexpo/modules/kotlin/exception/ExceptionDecoratorKt\n*L\n1#1,47:1\n4#2,6:48\n*S KotlinDebug\n*F\n+ 1 ModuleHolder.kt\nexpo/modules/kotlin/ModuleHolder\n*L\n17#1:48,6\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000@\n\u0002\u0018\u0002\n\u0002\u0010\u0000\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0002\u0008\u0005\n\u0002\u0010\u000e\n\u0002\u0008\u0003\n\u0002\u0010\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0007\u0018\u00002\u00020\u0001B\r\u0012\u0006\u0010\u0002\u001a\u00020\u0003\u00a2\u0006\u0002\u0010\u0004J\u001e\u0010\u000f\u001a\u00020\u00102\u0006\u0010\u0011\u001a\u00020\u000c2\u0006\u0010\u0012\u001a\u00020\u00132\u0006\u0010\u0014\u001a\u00020\u0015J\u0006\u0010\u0016\u001a\u00020\u0010J\u000e\u0010\u0017\u001a\u00020\u00102\u0006\u0010\u0018\u001a\u00020\u0019J!\u0010\u0017\u001a\u00020\u0010\"\u0004\u0008\u0000\u0010\u001a2\u0006\u0010\u0018\u001a\u00020\u00192\u0006\u0010\u001b\u001a\u0002H\u001a\u00a2\u0006\u0002\u0010\u001cJ/\u0010\u0017\u001a\u00020\u0010\"\u0004\u0008\u0000\u0010\u001d\"\u0004\u0008\u0001\u0010\u001a2\u0006\u0010\u0018\u001a\u00020\u00192\u0006\u0010\u001e\u001a\u0002H\u001d2\u0006\u0010\u001b\u001a\u0002H\u001a\u00a2\u0006\u0002\u0010\u001fR\u0011\u0010\u0005\u001a\u00020\u0006\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\u0007\u0010\u0008R\u0011\u0010\u0002\u001a\u00020\u0003\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\t\u0010\nR\u0011\u0010\u000b\u001a\u00020\u000c8F\u00a2\u0006\u0006\u001a\u0004\u0008\r\u0010\u000e\u00a8\u0006 "
    }
    d2 = {
        "Lexpo/modules/kotlin/ModuleHolder;",
        "",
        "module",
        "Lexpo/modules/kotlin/modules/Module;",
        "(Lexpo/modules/kotlin/modules/Module;)V",
        "definition",
        "Lexpo/modules/kotlin/modules/ModuleDefinitionData;",
        "getDefinition",
        "()Lexpo/modules/kotlin/modules/ModuleDefinitionData;",
        "getModule",
        "()Lexpo/modules/kotlin/modules/Module;",
        "name",
        "",
        "getName",
        "()Ljava/lang/String;",
        "call",
        "",
        "methodName",
        "args",
        "Lcom/facebook/react/bridge/ReadableArray;",
        "promise",
        "Lexpo/modules/kotlin/Promise;",
        "cleanUp",
        "post",
        "eventName",
        "Lexpo/modules/kotlin/events/EventName;",
        "Payload",
        "payload",
        "(Lexpo/modules/kotlin/events/EventName;Ljava/lang/Object;)V",
        "Sender",
        "sender",
        "(Lexpo/modules/kotlin/events/EventName;Ljava/lang/Object;Ljava/lang/Object;)V",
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
.field private final definition:Lexpo/modules/kotlin/modules/ModuleDefinitionData;

.field private final module:Lexpo/modules/kotlin/modules/Module;


# direct methods
.method public constructor <init>(Lexpo/modules/kotlin/modules/Module;)V
    .locals 1

    const-string v0, "module"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lexpo/modules/kotlin/ModuleHolder;->module:Lexpo/modules/kotlin/modules/Module;

    .line 14
    invoke-virtual {p1}, Lexpo/modules/kotlin/modules/Module;->definition()Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    move-result-object p1

    iput-object p1, p0, Lexpo/modules/kotlin/ModuleHolder;->definition:Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    return-void
.end method


# virtual methods
.method public final call(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lexpo/modules/kotlin/Promise;)V
    .locals 1

    const-string v0, "methodName"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "args"

    invoke-static {p2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "promise"

    invoke-static {p3, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 20
    :try_start_0
    invoke-virtual {p0}, Lexpo/modules/kotlin/ModuleHolder;->getDefinition()Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    move-result-object v0

    invoke-virtual {v0}, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->getMethods()Ljava/util/Map;

    move-result-object v0

    invoke-interface {v0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    if-eqz v0, :cond_0

    .line 23
    invoke-virtual {v0, p0, p2, p3}, Lexpo/modules/kotlin/functions/AnyFunction;->call(Lexpo/modules/kotlin/ModuleHolder;Lcom/facebook/react/bridge/ReadableArray;Lexpo/modules/kotlin/Promise;)V

    .line 24
    sget-object p1, Lkotlin/Unit;->INSTANCE:Lkotlin/Unit;

    return-void

    .line 21
    :cond_0
    new-instance p2, Lexpo/modules/kotlin/exception/MethodNotFoundException;

    invoke-direct {p2}, Lexpo/modules/kotlin/exception/MethodNotFoundException;-><init>()V

    throw p2
    :try_end_0
    .catch Lexpo/modules/kotlin/exception/CodedException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    :catchall_0
    move-exception p2

    .line 53
    new-instance p3, Lexpo/modules/kotlin/exception/UnexpectedException;

    invoke-direct {p3, p2}, Lexpo/modules/kotlin/exception/UnexpectedException;-><init>(Ljava/lang/Throwable;)V

    check-cast p3, Lexpo/modules/kotlin/exception/CodedException;

    .line 18
    new-instance p2, Lexpo/modules/kotlin/exception/FunctionCallException;

    invoke-virtual {p0}, Lexpo/modules/kotlin/ModuleHolder;->getDefinition()Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    move-result-object v0

    invoke-virtual {v0}, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->getName()Ljava/lang/String;

    move-result-object v0

    invoke-direct {p2, p1, v0, p3}, Lexpo/modules/kotlin/exception/FunctionCallException;-><init>(Ljava/lang/String;Ljava/lang/String;Lexpo/modules/kotlin/exception/CodedException;)V

    check-cast p2, Ljava/lang/Throwable;

    throw p2

    :catch_0
    move-exception p2

    new-instance p3, Lexpo/modules/kotlin/exception/FunctionCallException;

    invoke-virtual {p0}, Lexpo/modules/kotlin/ModuleHolder;->getDefinition()Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    move-result-object v0

    invoke-virtual {v0}, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->getName()Ljava/lang/String;

    move-result-object v0

    invoke-direct {p3, p1, v0, p2}, Lexpo/modules/kotlin/exception/FunctionCallException;-><init>(Ljava/lang/String;Ljava/lang/String;Lexpo/modules/kotlin/exception/CodedException;)V

    check-cast p3, Ljava/lang/Throwable;

    throw p3
.end method

.method public final cleanUp()V
    .locals 1

    .line 44
    iget-object v0, p0, Lexpo/modules/kotlin/ModuleHolder;->module:Lexpo/modules/kotlin/modules/Module;

    invoke-virtual {v0}, Lexpo/modules/kotlin/modules/Module;->cleanUp$expo_modules_core_release()V

    return-void
.end method

.method public final getDefinition()Lexpo/modules/kotlin/modules/ModuleDefinitionData;
    .locals 1

    .line 14
    iget-object v0, p0, Lexpo/modules/kotlin/ModuleHolder;->definition:Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    return-object v0
.end method

.method public final getModule()Lexpo/modules/kotlin/modules/Module;
    .locals 1

    .line 13
    iget-object v0, p0, Lexpo/modules/kotlin/ModuleHolder;->module:Lexpo/modules/kotlin/modules/Module;

    return-object v0
.end method

.method public final getName()Ljava/lang/String;
    .locals 1

    .line 15
    iget-object v0, p0, Lexpo/modules/kotlin/ModuleHolder;->definition:Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    invoke-virtual {v0}, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->getName()Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public final post(Lexpo/modules/kotlin/events/EventName;)V
    .locals 1

    const-string v0, "eventName"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 27
    iget-object v0, p0, Lexpo/modules/kotlin/ModuleHolder;->definition:Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    invoke-virtual {v0}, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->getEventListeners()Ljava/util/Map;

    move-result-object v0

    invoke-interface {v0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Lexpo/modules/kotlin/events/EventListener;

    if-nez p1, :cond_0

    return-void

    .line 28
    :cond_0
    instance-of v0, p1, Lexpo/modules/kotlin/events/BasicEventListener;

    if-eqz v0, :cond_1

    check-cast p1, Lexpo/modules/kotlin/events/BasicEventListener;

    goto :goto_0

    :cond_1
    const/4 p1, 0x0

    :goto_0
    if-nez p1, :cond_2

    goto :goto_1

    :cond_2
    invoke-virtual {p1}, Lexpo/modules/kotlin/events/BasicEventListener;->call()V

    :goto_1
    return-void
.end method

.method public final post(Lexpo/modules/kotlin/events/EventName;Ljava/lang/Object;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<Payload:",
            "Ljava/lang/Object;",
            ">(",
            "Lexpo/modules/kotlin/events/EventName;",
            "TPayload;)V"
        }
    .end annotation

    const-string v0, "eventName"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 33
    iget-object v0, p0, Lexpo/modules/kotlin/ModuleHolder;->definition:Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    invoke-virtual {v0}, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->getEventListeners()Ljava/util/Map;

    move-result-object v0

    invoke-interface {v0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Lexpo/modules/kotlin/events/EventListener;

    if-nez p1, :cond_0

    return-void

    .line 34
    :cond_0
    instance-of v0, p1, Lexpo/modules/kotlin/events/EventListenerWithPayload;

    if-eqz v0, :cond_1

    check-cast p1, Lexpo/modules/kotlin/events/EventListenerWithPayload;

    goto :goto_0

    :cond_1
    const/4 p1, 0x0

    :goto_0
    if-nez p1, :cond_2

    goto :goto_1

    :cond_2
    invoke-virtual {p1, p2}, Lexpo/modules/kotlin/events/EventListenerWithPayload;->call(Ljava/lang/Object;)V

    :goto_1
    return-void
.end method

.method public final post(Lexpo/modules/kotlin/events/EventName;Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<Sender:",
            "Ljava/lang/Object;",
            "Payload:",
            "Ljava/lang/Object;",
            ">(",
            "Lexpo/modules/kotlin/events/EventName;",
            "TSender;TPayload;)V"
        }
    .end annotation

    const-string v0, "eventName"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 39
    iget-object v0, p0, Lexpo/modules/kotlin/ModuleHolder;->definition:Lexpo/modules/kotlin/modules/ModuleDefinitionData;

    invoke-virtual {v0}, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->getEventListeners()Ljava/util/Map;

    move-result-object v0

    invoke-interface {v0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Lexpo/modules/kotlin/events/EventListener;

    if-nez p1, :cond_0

    return-void

    .line 40
    :cond_0
    instance-of v0, p1, Lexpo/modules/kotlin/events/EventListenerWithSenderAndPayload;

    if-eqz v0, :cond_1

    check-cast p1, Lexpo/modules/kotlin/events/EventListenerWithSenderAndPayload;

    goto :goto_0

    :cond_1
    const/4 p1, 0x0

    :goto_0
    if-nez p1, :cond_2

    goto :goto_1

    :cond_2
    invoke-virtual {p1, p2, p3}, Lexpo/modules/kotlin/events/EventListenerWithSenderAndPayload;->call(Ljava/lang/Object;Ljava/lang/Object;)V

    :goto_1
    return-void
.end method
