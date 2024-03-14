.class public final Lexpo/modules/kotlin/modules/ModuleDefinitionData;
.super Ljava/lang/Object;
.source "ModuleDefinitionData.kt"


# annotations
.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u00008\n\u0002\u0018\u0002\n\u0002\u0010\u0000\n\u0000\n\u0002\u0010\u000e\n\u0000\n\u0002\u0018\u0002\n\u0002\u0010$\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\r\u0018\u00002\u00020\u0001Bk\u0012\u0006\u0010\u0002\u001a\u00020\u0003\u0012\u001a\u0010\u0004\u001a\u0016\u0012\u0012\u0012\u0010\u0012\u0004\u0012\u00020\u0003\u0012\u0006\u0012\u0004\u0018\u00010\u00010\u00060\u0005\u0012\u0012\u0010\u0007\u001a\u000e\u0012\u0004\u0012\u00020\u0003\u0012\u0004\u0012\u00020\u00080\u0006\u0012\n\u0008\u0002\u0010\t\u001a\u0004\u0018\u00010\n\u0012\u0014\u0008\u0002\u0010\u000b\u001a\u000e\u0012\u0004\u0012\u00020\u000c\u0012\u0004\u0012\u00020\r0\u0006\u0012\n\u0008\u0002\u0010\u000e\u001a\u0004\u0018\u00010\u000f\u00a2\u0006\u0002\u0010\u0010R%\u0010\u0004\u001a\u0016\u0012\u0012\u0012\u0010\u0012\u0004\u0012\u00020\u0003\u0012\u0006\u0012\u0004\u0018\u00010\u00010\u00060\u0005\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\u0011\u0010\u0012R\u001d\u0010\u000b\u001a\u000e\u0012\u0004\u0012\u00020\u000c\u0012\u0004\u0012\u00020\r0\u0006\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\u0013\u0010\u0014R\u0013\u0010\u000e\u001a\u0004\u0018\u00010\u000f\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\u0015\u0010\u0016R\u001d\u0010\u0007\u001a\u000e\u0012\u0004\u0012\u00020\u0003\u0012\u0004\u0012\u00020\u00080\u0006\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\u0017\u0010\u0014R\u0011\u0010\u0002\u001a\u00020\u0003\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\u0018\u0010\u0019R\u0013\u0010\t\u001a\u0004\u0018\u00010\n\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\u001a\u0010\u001b\u00a8\u0006\u001c"
    }
    d2 = {
        "Lexpo/modules/kotlin/modules/ModuleDefinitionData;",
        "",
        "name",
        "",
        "constantsProvider",
        "Lkotlin/Function0;",
        "",
        "methods",
        "Lexpo/modules/kotlin/functions/AnyFunction;",
        "viewManagerDefinition",
        "Lexpo/modules/kotlin/views/ViewManagerDefinition;",
        "eventListeners",
        "Lexpo/modules/kotlin/events/EventName;",
        "Lexpo/modules/kotlin/events/EventListener;",
        "eventsDefinition",
        "Lexpo/modules/kotlin/events/EventsDefinition;",
        "(Ljava/lang/String;Lkotlin/jvm/functions/Function0;Ljava/util/Map;Lexpo/modules/kotlin/views/ViewManagerDefinition;Ljava/util/Map;Lexpo/modules/kotlin/events/EventsDefinition;)V",
        "getConstantsProvider",
        "()Lkotlin/jvm/functions/Function0;",
        "getEventListeners",
        "()Ljava/util/Map;",
        "getEventsDefinition",
        "()Lexpo/modules/kotlin/events/EventsDefinition;",
        "getMethods",
        "getName",
        "()Ljava/lang/String;",
        "getViewManagerDefinition",
        "()Lexpo/modules/kotlin/views/ViewManagerDefinition;",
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
.field private final constantsProvider:Lkotlin/jvm/functions/Function0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function0<",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;>;"
        }
    .end annotation
.end field

.field private final eventListeners:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Lexpo/modules/kotlin/events/EventName;",
            "Lexpo/modules/kotlin/events/EventListener;",
            ">;"
        }
    .end annotation
.end field

.field private final eventsDefinition:Lexpo/modules/kotlin/events/EventsDefinition;

.field private final methods:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lexpo/modules/kotlin/functions/AnyFunction;",
            ">;"
        }
    .end annotation
.end field

.field private final name:Ljava/lang/String;

.field private final viewManagerDefinition:Lexpo/modules/kotlin/views/ViewManagerDefinition;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lkotlin/jvm/functions/Function0;Ljava/util/Map;Lexpo/modules/kotlin/views/ViewManagerDefinition;Ljava/util/Map;Lexpo/modules/kotlin/events/EventsDefinition;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lkotlin/jvm/functions/Function0<",
            "+",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "+",
            "Ljava/lang/Object;",
            ">;>;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "+",
            "Lexpo/modules/kotlin/functions/AnyFunction;",
            ">;",
            "Lexpo/modules/kotlin/views/ViewManagerDefinition;",
            "Ljava/util/Map<",
            "Lexpo/modules/kotlin/events/EventName;",
            "+",
            "Lexpo/modules/kotlin/events/EventListener;",
            ">;",
            "Lexpo/modules/kotlin/events/EventsDefinition;",
            ")V"
        }
    .end annotation

    const-string v0, "name"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "constantsProvider"

    invoke-static {p2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "methods"

    invoke-static {p3, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "eventListeners"

    invoke-static {p5, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    iput-object p1, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->name:Ljava/lang/String;

    .line 11
    iput-object p2, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->constantsProvider:Lkotlin/jvm/functions/Function0;

    .line 12
    iput-object p3, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->methods:Ljava/util/Map;

    .line 13
    iput-object p4, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->viewManagerDefinition:Lexpo/modules/kotlin/views/ViewManagerDefinition;

    .line 14
    iput-object p5, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->eventListeners:Ljava/util/Map;

    .line 15
    iput-object p6, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->eventsDefinition:Lexpo/modules/kotlin/events/EventsDefinition;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Lkotlin/jvm/functions/Function0;Ljava/util/Map;Lexpo/modules/kotlin/views/ViewManagerDefinition;Ljava/util/Map;Lexpo/modules/kotlin/events/EventsDefinition;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 9

    and-int/lit8 v0, p7, 0x8

    const/4 v1, 0x0

    if-eqz v0, :cond_0

    move-object v6, v1

    goto :goto_0

    :cond_0
    move-object v6, p4

    :goto_0
    and-int/lit8 v0, p7, 0x10

    if-eqz v0, :cond_1

    .line 14
    invoke-static {}, Lkotlin/collections/MapsKt;->emptyMap()Ljava/util/Map;

    move-result-object v0

    move-object v7, v0

    goto :goto_1

    :cond_1
    move-object v7, p5

    :goto_1
    and-int/lit8 v0, p7, 0x20

    if-eqz v0, :cond_2

    move-object v8, v1

    goto :goto_2

    :cond_2
    move-object v8, p6

    :goto_2
    move-object v2, p0

    move-object v3, p1

    move-object v4, p2

    move-object v5, p3

    .line 9
    invoke-direct/range {v2 .. v8}, Lexpo/modules/kotlin/modules/ModuleDefinitionData;-><init>(Ljava/lang/String;Lkotlin/jvm/functions/Function0;Ljava/util/Map;Lexpo/modules/kotlin/views/ViewManagerDefinition;Ljava/util/Map;Lexpo/modules/kotlin/events/EventsDefinition;)V

    return-void
.end method


# virtual methods
.method public final getConstantsProvider()Lkotlin/jvm/functions/Function0;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function0<",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;>;"
        }
    .end annotation

    .line 11
    iget-object v0, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->constantsProvider:Lkotlin/jvm/functions/Function0;

    return-object v0
.end method

.method public final getEventListeners()Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Lexpo/modules/kotlin/events/EventName;",
            "Lexpo/modules/kotlin/events/EventListener;",
            ">;"
        }
    .end annotation

    .line 14
    iget-object v0, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->eventListeners:Ljava/util/Map;

    return-object v0
.end method

.method public final getEventsDefinition()Lexpo/modules/kotlin/events/EventsDefinition;
    .locals 1

    .line 15
    iget-object v0, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->eventsDefinition:Lexpo/modules/kotlin/events/EventsDefinition;

    return-object v0
.end method

.method public final getMethods()Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lexpo/modules/kotlin/functions/AnyFunction;",
            ">;"
        }
    .end annotation

    .line 12
    iget-object v0, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->methods:Ljava/util/Map;

    return-object v0
.end method

.method public final getName()Ljava/lang/String;
    .locals 1

    .line 10
    iget-object v0, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->name:Ljava/lang/String;

    return-object v0
.end method

.method public final getViewManagerDefinition()Lexpo/modules/kotlin/views/ViewManagerDefinition;
    .locals 1

    .line 13
    iget-object v0, p0, Lexpo/modules/kotlin/modules/ModuleDefinitionData;->viewManagerDefinition:Lexpo/modules/kotlin/views/ViewManagerDefinition;

    return-object v0
.end method
