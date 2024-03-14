.class Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;
.super Ljava/lang/Object;
.source "BarLineChartBaseManager.java"


# instance fields
.field private extraProperties:Ljava/util/WeakHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/WeakHashMap<",
            "Lcom/github/mikephil/charting/charts/BarLineChartBase;",
            "Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method constructor <init>()V
    .locals 1

    .line 37
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 40
    new-instance v0, Ljava/util/WeakHashMap;

    invoke-direct {v0}, Ljava/util/WeakHashMap;-><init>()V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->extraProperties:Ljava/util/WeakHashMap;

    return-void
.end method


# virtual methods
.method public declared-synchronized getExtraProperties(Lcom/github/mikephil/charting/charts/BarLineChartBase;)Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;
    .locals 2

    monitor-enter p0

    .line 43
    :try_start_0
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->extraProperties:Ljava/util/WeakHashMap;

    invoke-virtual {v0, p1}, Ljava/util/WeakHashMap;->containsKey(Ljava/lang/Object;)Z

    move-result v0

    if-nez v0, :cond_0

    .line 44
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->extraProperties:Ljava/util/WeakHashMap;

    new-instance v1, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;

    invoke-direct {v1}, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;-><init>()V

    invoke-virtual {v0, p1, v1}, Ljava/util/WeakHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    :cond_0
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->extraProperties:Ljava/util/WeakHashMap;

    invoke-virtual {v0, p1}, Ljava/util/WeakHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    monitor-exit p0

    return-object p1

    :catchall_0
    move-exception p1

    monitor-exit p0

    throw p1
.end method
