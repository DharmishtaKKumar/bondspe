.class public abstract Lexpo/modules/kotlin/functions/AnyFunction;
.super Ljava/lang/Object;
.source "AnyFunction.kt"


# annotations
.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nAnyFunction.kt\nKotlin\n*S Kotlin\n*F\n+ 1 AnyFunction.kt\nexpo/modules/kotlin/functions/AnyFunction\n+ 2 _Collections.kt\nkotlin/collections/CollectionsKt___CollectionsKt\n+ 3 DynamicExtenstions.kt\nexpo/modules/kotlin/DynamicExtenstionsKt\n+ 4 ExceptionDecorator.kt\nexpo/modules/kotlin/exception/ExceptionDecoratorKt\n*L\n1#1,51:1\n1849#2:52\n1850#2:63\n6#3,2:53\n9#3:61\n8#3:62\n4#4,6:55\n*S KotlinDebug\n*F\n+ 1 AnyFunction.kt\nexpo/modules/kotlin/functions/AnyFunction\n*L\n39#1:52\n39#1:63\n40#1:53,2\n40#1:61\n40#1:62\n41#1:55,6\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000>\n\u0002\u0018\u0002\n\u0002\u0010\u0000\n\u0000\n\u0002\u0010\u000e\n\u0000\n\u0002\u0010\u0011\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0010\u0008\n\u0002\u0008\u0006\n\u0002\u0010\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0007\u0008&\u0018\u00002\u00020\u0001B\u001b\u0012\u0006\u0010\u0002\u001a\u00020\u0003\u0012\u000c\u0010\u0004\u001a\u0008\u0012\u0004\u0012\u00020\u00060\u0005\u00a2\u0006\u0002\u0010\u0007J\u001e\u0010\u000f\u001a\u00020\u00102\u0006\u0010\u0011\u001a\u00020\u00122\u0006\u0010\u0013\u001a\u00020\u00142\u0006\u0010\u0015\u001a\u00020\u0016J1\u0010\u0017\u001a\u00020\u00102\u0006\u0010\u0018\u001a\u00020\u00122\u0010\u0010\u0013\u001a\u000c\u0012\u0008\u0008\u0001\u0012\u0004\u0018\u00010\u00010\u00052\u0006\u0010\u0015\u001a\u00020\u0016H \u00a2\u0006\u0004\u0008\u0019\u0010\u001aJ\u001f\u0010\u001b\u001a\u000c\u0012\u0008\u0008\u0001\u0012\u0004\u0018\u00010\u00010\u00052\u0006\u0010\u0013\u001a\u00020\u0014H\u0002\u00a2\u0006\u0002\u0010\u001cR\u0011\u0010\u0008\u001a\u00020\t8F\u00a2\u0006\u0006\u001a\u0004\u0008\n\u0010\u000bR\u0016\u0010\u0004\u001a\u0008\u0012\u0004\u0012\u00020\u00060\u0005X\u0082\u0004\u00a2\u0006\u0004\n\u0002\u0010\u000cR\u0014\u0010\u0002\u001a\u00020\u0003X\u0084\u0004\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\r\u0010\u000e\u00a8\u0006\u001d"
    }
    d2 = {
        "Lexpo/modules/kotlin/functions/AnyFunction;",
        "",
        "name",
        "",
        "desiredArgsTypes",
        "",
        "Lexpo/modules/kotlin/types/AnyType;",
        "(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;)V",
        "argsCount",
        "",
        "getArgsCount",
        "()I",
        "[Lexpo/modules/kotlin/types/AnyType;",
        "getName",
        "()Ljava/lang/String;",
        "call",
        "",
        "module",
        "Lexpo/modules/kotlin/ModuleHolder;",
        "args",
        "Lcom/facebook/react/bridge/ReadableArray;",
        "promise",
        "Lexpo/modules/kotlin/Promise;",
        "callImplementation",
        "holder",
        "callImplementation$expo_modules_core_release",
        "(Lexpo/modules/kotlin/ModuleHolder;[Ljava/lang/Object;Lexpo/modules/kotlin/Promise;)V",
        "convertArgs",
        "(Lcom/facebook/react/bridge/ReadableArray;)[Ljava/lang/Object;",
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
.field private final desiredArgsTypes:[Lexpo/modules/kotlin/types/AnyType;

.field private final name:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;)V
    .locals 1

    const-string v0, "name"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "desiredArgsTypes"

    invoke-static {p2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 14
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 15
    iput-object p1, p0, Lexpo/modules/kotlin/functions/AnyFunction;->name:Ljava/lang/String;

    .line 16
    iput-object p2, p0, Lexpo/modules/kotlin/functions/AnyFunction;->desiredArgsTypes:[Lexpo/modules/kotlin/types/AnyType;

    return-void
.end method

.method private final convertArgs(Lcom/facebook/react/bridge/ReadableArray;)[Ljava/lang/Object;
    .locals 7
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Lexpo/modules/kotlin/exception/CodedException;
        }
    .end annotation

    const-string v0, "type"

    .line 35
    iget-object v1, p0, Lexpo/modules/kotlin/functions/AnyFunction;->desiredArgsTypes:[Lexpo/modules/kotlin/types/AnyType;

    array-length v1, v1

    new-array v2, v1, [Ljava/lang/Object;

    const/4 v3, 0x0

    :goto_0
    if-ge v3, v1, :cond_0

    const/4 v4, 0x0

    aput-object v4, v2, v3

    add-int/lit8 v3, v3, 0x1

    goto :goto_0

    .line 36
    :cond_0
    invoke-static {p1}, Lexpo/modules/kotlin/ReadableArrayIteratorKt;->iterator(Lcom/facebook/react/bridge/ReadableArray;)Lexpo/modules/kotlin/ReadableArrayIterator;

    move-result-object p1

    .line 37
    iget-object v1, p0, Lexpo/modules/kotlin/functions/AnyFunction;->desiredArgsTypes:[Lexpo/modules/kotlin/types/AnyType;

    .line 38
    invoke-static {v1}, Lkotlin/collections/ArraysKt;->withIndex([Ljava/lang/Object;)Ljava/lang/Iterable;

    move-result-object v1

    .line 52
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v1

    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    move-result v3

    if-eqz v3, :cond_1

    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Lkotlin/collections/IndexedValue;

    .line 39
    invoke-virtual {v3}, Lkotlin/collections/IndexedValue;->component1()I

    move-result v4

    invoke-virtual {v3}, Lkotlin/collections/IndexedValue;->component2()Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Lexpo/modules/kotlin/types/AnyType;

    .line 40
    invoke-virtual {p1}, Lexpo/modules/kotlin/ReadableArrayIterator;->next()Lcom/facebook/react/bridge/Dynamic;

    move-result-object v5

    .line 44
    :try_start_0
    invoke-virtual {v3, v5}, Lexpo/modules/kotlin/types/AnyType;->convert(Lcom/facebook/react/bridge/Dynamic;)Ljava/lang/Object;

    move-result-object v6

    aput-object v6, v2, v4

    .line 45
    sget-object v3, Lkotlin/Unit;->INSTANCE:Lkotlin/Unit;
    :try_end_0
    .catch Lexpo/modules/kotlin/exception/CodedException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    :try_start_1
    sget-object v3, Lkotlin/Unit;->INSTANCE:Lkotlin/Unit;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 61
    invoke-interface {v5}, Lcom/facebook/react/bridge/Dynamic;->recycle()V

    goto :goto_1

    :catchall_0
    move-exception p1

    .line 60
    :try_start_2
    new-instance v1, Lexpo/modules/kotlin/exception/UnexpectedException;

    invoke-direct {v1, p1}, Lexpo/modules/kotlin/exception/UnexpectedException;-><init>(Ljava/lang/Throwable;)V

    check-cast v1, Lexpo/modules/kotlin/exception/CodedException;

    .line 42
    new-instance p1, Lexpo/modules/kotlin/exception/ArgumentCastException;

    invoke-virtual {v3}, Lexpo/modules/kotlin/types/AnyType;->getKType()Lkotlin/reflect/KType;

    move-result-object v2

    invoke-interface {v5}, Lcom/facebook/react/bridge/Dynamic;->getType()Lcom/facebook/react/bridge/ReadableType;

    move-result-object v3

    invoke-static {v3, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    invoke-direct {p1, v2, v4, v3, v1}, Lexpo/modules/kotlin/exception/ArgumentCastException;-><init>(Lkotlin/reflect/KType;ILcom/facebook/react/bridge/ReadableType;Lexpo/modules/kotlin/exception/CodedException;)V

    check-cast p1, Ljava/lang/Throwable;

    throw p1

    :catch_0
    move-exception p1

    new-instance v1, Lexpo/modules/kotlin/exception/ArgumentCastException;

    invoke-virtual {v3}, Lexpo/modules/kotlin/types/AnyType;->getKType()Lkotlin/reflect/KType;

    move-result-object v2

    invoke-interface {v5}, Lcom/facebook/react/bridge/Dynamic;->getType()Lcom/facebook/react/bridge/ReadableType;

    move-result-object v3

    invoke-static {v3, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    invoke-direct {v1, v2, v4, v3, p1}, Lexpo/modules/kotlin/exception/ArgumentCastException;-><init>(Lkotlin/reflect/KType;ILcom/facebook/react/bridge/ReadableType;Lexpo/modules/kotlin/exception/CodedException;)V

    check-cast v1, Ljava/lang/Throwable;

    throw v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    :catchall_1
    move-exception p1

    .line 61
    invoke-interface {v5}, Lcom/facebook/react/bridge/Dynamic;->recycle()V

    throw p1

    :cond_1
    return-object v2
.end method


# virtual methods
.method public final call(Lexpo/modules/kotlin/ModuleHolder;Lcom/facebook/react/bridge/ReadableArray;Lexpo/modules/kotlin/Promise;)V
    .locals 2
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Lexpo/modules/kotlin/exception/CodedException;
        }
    .end annotation

    const-string v0, "module"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "args"

    invoke-static {p2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "promise"

    invoke-static {p3, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 20
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AnyFunction;->desiredArgsTypes:[Lexpo/modules/kotlin/types/AnyType;

    array-length v0, v0

    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    move-result v1

    if-ne v0, v1, :cond_0

    .line 24
    invoke-direct {p0, p2}, Lexpo/modules/kotlin/functions/AnyFunction;->convertArgs(Lcom/facebook/react/bridge/ReadableArray;)[Ljava/lang/Object;

    move-result-object p2

    .line 25
    invoke-virtual {p0, p1, p2, p3}, Lexpo/modules/kotlin/functions/AnyFunction;->callImplementation$expo_modules_core_release(Lexpo/modules/kotlin/ModuleHolder;[Ljava/lang/Object;Lexpo/modules/kotlin/Promise;)V

    return-void

    .line 21
    :cond_0
    new-instance p1, Lexpo/modules/kotlin/exception/InvalidArgsNumberException;

    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    move-result p2

    iget-object p3, p0, Lexpo/modules/kotlin/functions/AnyFunction;->desiredArgsTypes:[Lexpo/modules/kotlin/types/AnyType;

    array-length p3, p3

    invoke-direct {p1, p2, p3}, Lexpo/modules/kotlin/exception/InvalidArgsNumberException;-><init>(II)V

    throw p1
.end method

.method public abstract callImplementation$expo_modules_core_release(Lexpo/modules/kotlin/ModuleHolder;[Ljava/lang/Object;Lexpo/modules/kotlin/Promise;)V
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Lexpo/modules/kotlin/exception/CodedException;
        }
    .end annotation
.end method

.method public final getArgsCount()I
    .locals 1

    .line 31
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AnyFunction;->desiredArgsTypes:[Lexpo/modules/kotlin/types/AnyType;

    array-length v0, v0

    return v0
.end method

.method protected final getName()Ljava/lang/String;
    .locals 1

    .line 15
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AnyFunction;->name:Ljava/lang/String;

    return-object v0
.end method
