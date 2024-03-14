.class final Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;
.super Lkotlin/coroutines/jvm/internal/SuspendLambda;
.source "AsyncSuspendFunction.kt"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lexpo/modules/kotlin/functions/AsyncSuspendFunction;->callImplementation$expo_modules_core_release(Lexpo/modules/kotlin/ModuleHolder;[Ljava/lang/Object;Lexpo/modules/kotlin/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lkotlin/coroutines/jvm/internal/SuspendLambda;",
        "Lkotlin/jvm/functions/Function2<",
        "Lkotlinx/coroutines/CoroutineScope;",
        "Lkotlin/coroutines/Continuation<",
        "-",
        "Lkotlin/Unit;",
        ">;",
        "Ljava/lang/Object;",
        ">;"
    }
.end annotation

.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nAsyncSuspendFunction.kt\nKotlin\n*S Kotlin\n*F\n+ 1 AsyncSuspendFunction.kt\nexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1\n+ 2 ExceptionDecorator.kt\nexpo/modules/kotlin/exception/ExceptionDecoratorKt\n*L\n1#1,37:1\n4#2,6:38\n*S KotlinDebug\n*F\n+ 1 AsyncSuspendFunction.kt\nexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1\n*L\n23#1:38,6\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000\n\n\u0000\n\u0002\u0010\u0002\n\u0002\u0018\u0002\u0010\u0000\u001a\u00020\u0001*\u00020\u0002H\u008a@"
    }
    d2 = {
        "<anonymous>",
        "",
        "Lkotlinx/coroutines/CoroutineScope;"
    }
    k = 0x3
    mv = {
        0x1,
        0x6,
        0x0
    }
    xi = 0x30
.end annotation

.annotation runtime Lkotlin/coroutines/jvm/internal/DebugMetadata;
    c = "expo.modules.kotlin.functions.AsyncSuspendFunction$callImplementation$1"
    f = "AsyncSuspendFunction.kt"
    i = {
        0x0
    }
    l = {
        0x18
    }
    m = "invokeSuspend"
    n = {
        "$this$launch"
    }
    s = {
        "L$0"
    }
.end annotation


# instance fields
.field final synthetic $args:[Ljava/lang/Object;

.field final synthetic $holder:Lexpo/modules/kotlin/ModuleHolder;

.field final synthetic $promise:Lexpo/modules/kotlin/Promise;

.field final synthetic $scope:Lkotlinx/coroutines/CoroutineScope;

.field private synthetic L$0:Ljava/lang/Object;

.field L$1:Ljava/lang/Object;

.field L$2:Ljava/lang/Object;

.field label:I

.field final synthetic this$0:Lexpo/modules/kotlin/functions/AsyncSuspendFunction;


# direct methods
.method constructor <init>(Lexpo/modules/kotlin/Promise;Lexpo/modules/kotlin/functions/AsyncSuspendFunction;Lexpo/modules/kotlin/ModuleHolder;Lkotlinx/coroutines/CoroutineScope;[Ljava/lang/Object;Lkotlin/coroutines/Continuation;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lexpo/modules/kotlin/Promise;",
            "Lexpo/modules/kotlin/functions/AsyncSuspendFunction;",
            "Lexpo/modules/kotlin/ModuleHolder;",
            "Lkotlinx/coroutines/CoroutineScope;",
            "[",
            "Ljava/lang/Object;",
            "Lkotlin/coroutines/Continuation<",
            "-",
            "Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;",
            ">;)V"
        }
    .end annotation

    iput-object p1, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$promise:Lexpo/modules/kotlin/Promise;

    iput-object p2, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->this$0:Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    iput-object p3, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$holder:Lexpo/modules/kotlin/ModuleHolder;

    iput-object p4, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$scope:Lkotlinx/coroutines/CoroutineScope;

    iput-object p5, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$args:[Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p6}, Lkotlin/coroutines/jvm/internal/SuspendLambda;-><init>(ILkotlin/coroutines/Continuation;)V

    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lkotlin/coroutines/Continuation;)Lkotlin/coroutines/Continuation;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Object;",
            "Lkotlin/coroutines/Continuation<",
            "*>;)",
            "Lkotlin/coroutines/Continuation<",
            "Lkotlin/Unit;",
            ">;"
        }
    .end annotation

    new-instance v7, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;

    iget-object v1, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$promise:Lexpo/modules/kotlin/Promise;

    iget-object v2, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->this$0:Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    iget-object v3, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$holder:Lexpo/modules/kotlin/ModuleHolder;

    iget-object v4, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$scope:Lkotlinx/coroutines/CoroutineScope;

    iget-object v5, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$args:[Ljava/lang/Object;

    move-object v0, v7

    move-object v6, p2

    invoke-direct/range {v0 .. v6}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;-><init>(Lexpo/modules/kotlin/Promise;Lexpo/modules/kotlin/functions/AsyncSuspendFunction;Lexpo/modules/kotlin/ModuleHolder;Lkotlinx/coroutines/CoroutineScope;[Ljava/lang/Object;Lkotlin/coroutines/Continuation;)V

    iput-object p1, v7, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->L$0:Ljava/lang/Object;

    check-cast v7, Lkotlin/coroutines/Continuation;

    return-object v7
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    check-cast p1, Lkotlinx/coroutines/CoroutineScope;

    check-cast p2, Lkotlin/coroutines/Continuation;

    invoke-virtual {p0, p1, p2}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->invoke(Lkotlinx/coroutines/CoroutineScope;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;

    move-result-object p1

    return-object p1
.end method

.method public final invoke(Lkotlinx/coroutines/CoroutineScope;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlinx/coroutines/CoroutineScope;",
            "Lkotlin/coroutines/Continuation<",
            "-",
            "Lkotlin/Unit;",
            ">;)",
            "Ljava/lang/Object;"
        }
    .end annotation

    invoke-virtual {p0, p1, p2}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->create(Ljava/lang/Object;Lkotlin/coroutines/Continuation;)Lkotlin/coroutines/Continuation;

    move-result-object p1

    check-cast p1, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;

    sget-object p2, Lkotlin/Unit;->INSTANCE:Lkotlin/Unit;

    invoke-virtual {p1, p2}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p1

    return-object p1
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    invoke-static {}, Lkotlin/coroutines/intrinsics/IntrinsicsKt;->getCOROUTINE_SUSPENDED()Ljava/lang/Object;

    move-result-object v0

    .line 21
    iget v1, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->label:I

    const/4 v2, 0x1

    if-eqz v1, :cond_1

    if-ne v1, v2, :cond_0

    iget-object v0, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->L$2:Ljava/lang/Object;

    check-cast v0, Lexpo/modules/kotlin/ModuleHolder;

    iget-object v1, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->L$1:Ljava/lang/Object;

    check-cast v1, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    iget-object v2, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->L$0:Ljava/lang/Object;

    check-cast v2, Lkotlinx/coroutines/CoroutineScope;

    :try_start_0
    invoke-static {p1}, Lkotlin/ResultKt;->throwOnFailure(Ljava/lang/Object;)V
    :try_end_0
    .catch Lexpo/modules/kotlin/exception/CodedException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    goto :goto_0

    :catchall_0
    move-exception p1

    goto :goto_1

    :catch_0
    move-exception p1

    goto :goto_2

    .line 34
    :cond_0
    new-instance p1, Ljava/lang/IllegalStateException;

    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    invoke-direct {p1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    throw p1

    .line 21
    :cond_1
    invoke-static {p1}, Lkotlin/ResultKt;->throwOnFailure(Ljava/lang/Object;)V

    iget-object p1, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->L$0:Ljava/lang/Object;

    check-cast p1, Lkotlinx/coroutines/CoroutineScope;

    .line 23
    :try_start_1
    iget-object v1, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->this$0:Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    iget-object v3, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$holder:Lexpo/modules/kotlin/ModuleHolder;

    iget-object v4, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$scope:Lkotlinx/coroutines/CoroutineScope;

    iget-object v5, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$args:[Ljava/lang/Object;
    :try_end_1
    .catch Lexpo/modules/kotlin/exception/CodedException; {:try_start_1 .. :try_end_1} :catch_2
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 24
    :try_start_2
    invoke-static {v1}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;->access$getBody$p(Lexpo/modules/kotlin/functions/AsyncSuspendFunction;)Lkotlin/jvm/functions/Function3;

    move-result-object v6

    iput-object p1, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->L$0:Ljava/lang/Object;

    iput-object v1, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->L$1:Ljava/lang/Object;

    iput-object v3, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->L$2:Ljava/lang/Object;

    iput v2, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->label:I

    invoke-interface {v6, v4, v5, p0}, Lkotlin/jvm/functions/Function3;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v1
    :try_end_2
    .catch Lexpo/modules/kotlin/exception/CodedException; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    if-ne v1, v0, :cond_2

    return-object v0

    :cond_2
    move-object v2, p1

    move-object p1, v1

    .line 26
    :goto_0
    :try_start_3
    invoke-static {v2}, Lkotlinx/coroutines/CoroutineScopeKt;->isActive(Lkotlinx/coroutines/CoroutineScope;)Z

    move-result v0

    if-eqz v0, :cond_3

    .line 27
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$promise:Lexpo/modules/kotlin/Promise;

    invoke-interface {v0, p1}, Lexpo/modules/kotlin/Promise;->resolve(Ljava/lang/Object;)V

    goto :goto_3

    :catchall_1
    move-exception p1

    move-object v0, v3

    .line 43
    :goto_1
    new-instance v2, Lexpo/modules/kotlin/exception/UnexpectedException;

    invoke-direct {v2, p1}, Lexpo/modules/kotlin/exception/UnexpectedException;-><init>(Ljava/lang/Throwable;)V

    check-cast v2, Lexpo/modules/kotlin/exception/CodedException;

    .line 23
    new-instance p1, Lexpo/modules/kotlin/exception/FunctionCallException;

    invoke-virtual {v1}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;->getName()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0}, Lexpo/modules/kotlin/ModuleHolder;->getName()Ljava/lang/String;

    move-result-object v0

    invoke-direct {p1, v1, v0, v2}, Lexpo/modules/kotlin/exception/FunctionCallException;-><init>(Ljava/lang/String;Ljava/lang/String;Lexpo/modules/kotlin/exception/CodedException;)V

    check-cast p1, Ljava/lang/Throwable;

    throw p1

    :catch_1
    move-exception p1

    move-object v0, v3

    :goto_2
    new-instance v2, Lexpo/modules/kotlin/exception/FunctionCallException;

    invoke-virtual {v1}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;->getName()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0}, Lexpo/modules/kotlin/ModuleHolder;->getName()Ljava/lang/String;

    move-result-object v0

    invoke-direct {v2, v1, v0, p1}, Lexpo/modules/kotlin/exception/FunctionCallException;-><init>(Ljava/lang/String;Ljava/lang/String;Lexpo/modules/kotlin/exception/CodedException;)V

    check-cast v2, Ljava/lang/Throwable;

    throw v2
    :try_end_3
    .catch Lexpo/modules/kotlin/exception/CodedException; {:try_start_3 .. :try_end_3} :catch_2
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    :catchall_2
    move-exception p1

    .line 32
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$promise:Lexpo/modules/kotlin/Promise;

    new-instance v1, Lexpo/modules/kotlin/exception/UnexpectedException;

    invoke-direct {v1, p1}, Lexpo/modules/kotlin/exception/UnexpectedException;-><init>(Ljava/lang/Throwable;)V

    check-cast v1, Lexpo/modules/kotlin/exception/CodedException;

    invoke-interface {v0, v1}, Lexpo/modules/kotlin/Promise;->reject(Lexpo/modules/kotlin/exception/CodedException;)V

    goto :goto_3

    :catch_2
    move-exception p1

    .line 30
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction$callImplementation$1;->$promise:Lexpo/modules/kotlin/Promise;

    invoke-interface {v0, p1}, Lexpo/modules/kotlin/Promise;->reject(Lexpo/modules/kotlin/exception/CodedException;)V

    .line 34
    :cond_3
    :goto_3
    sget-object p1, Lkotlin/Unit;->INSTANCE:Lkotlin/Unit;

    return-object p1
.end method
