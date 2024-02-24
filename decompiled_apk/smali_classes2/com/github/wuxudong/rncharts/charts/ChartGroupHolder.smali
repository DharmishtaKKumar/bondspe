.class public Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;
.super Ljava/lang/Object;
.source "ChartGroupHolder.java"


# static fields
.field private static chartGroups:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/github/wuxudong/rncharts/charts/ChartHolder;",
            ">;>;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 28
    new-instance v0, Ljava/util/HashMap;

    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    sput-object v0, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->chartGroups:Ljava/util/Map;

    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static declared-synchronized addChart(Ljava/lang/String;Ljava/lang/String;Lcom/github/mikephil/charting/charts/BarLineChartBase;ZZ)V
    .locals 3

    const-class v0, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;

    monitor-enter v0

    .line 33
    :try_start_0
    sget-object v1, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->chartGroups:Ljava/util/Map;

    invoke-interface {v1, p0}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_0

    .line 34
    sget-object v1, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->chartGroups:Ljava/util/Map;

    new-instance v2, Ljava/util/HashMap;

    invoke-direct {v2}, Ljava/util/HashMap;-><init>()V

    invoke-interface {v1, p0, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 37
    :cond_0
    sget-object v1, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->chartGroups:Ljava/util/Map;

    invoke-interface {v1, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p0

    check-cast p0, Ljava/util/Map;

    new-instance v1, Lcom/github/wuxudong/rncharts/charts/ChartHolder;

    new-instance v2, Ljava/lang/ref/WeakReference;

    invoke-direct {v2, p2}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    invoke-direct {v1, v2, p3, p4}, Lcom/github/wuxudong/rncharts/charts/ChartHolder;-><init>(Ljava/lang/ref/WeakReference;ZZ)V

    invoke-interface {p0, p1, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 38
    monitor-exit v0

    return-void

    :catchall_0
    move-exception p0

    monitor-exit v0

    throw p0
.end method

.method public static declared-synchronized removeChart(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    const-class v0, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;

    monitor-enter v0

    .line 41
    :try_start_0
    sget-object v1, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->chartGroups:Ljava/util/Map;

    invoke-interface {v1, p0}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 42
    sget-object v1, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->chartGroups:Ljava/util/Map;

    invoke-interface {v1, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p0

    check-cast p0, Ljava/util/Map;

    invoke-interface {p0, p1}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 44
    :cond_0
    monitor-exit v0

    return-void

    :catchall_0
    move-exception p0

    monitor-exit v0

    throw p0
.end method

.method public static declared-synchronized sync(Ljava/lang/String;Ljava/lang/String;FFFF)V
    .locals 13

    const-class v1, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;

    monitor-enter v1

    .line 49
    :try_start_0
    sget-object v0, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->chartGroups:Ljava/util/Map;

    move-object v2, p0

    invoke-interface {v0, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Ljava/util/Map;

    if-eqz v0, :cond_6

    .line 51
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    move-result-object v0

    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v2

    if-eqz v2, :cond_6

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/util/Map$Entry;

    .line 52
    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Ljava/lang/String;

    move-object v4, p1

    invoke-virtual {v3, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-nez v3, :cond_0

    .line 53
    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Lcom/github/wuxudong/rncharts/charts/ChartHolder;

    .line 54
    iget-object v3, v2, Lcom/github/wuxudong/rncharts/charts/ChartHolder;->chart:Ljava/lang/ref/WeakReference;

    .line 55
    invoke-virtual {v3}, Ljava/lang/ref/WeakReference;->get()Ljava/lang/Object;

    move-result-object v3

    move-object v12, v3

    check-cast v12, Lcom/github/mikephil/charting/charts/BarLineChartBase;

    if-eqz v12, :cond_0

    .line 58
    invoke-virtual {v12}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getAxisLeft()Lcom/github/mikephil/charting/components/YAxis;

    move-result-object v3

    invoke-virtual {v3}, Lcom/github/mikephil/charting/components/YAxis;->isEnabled()Z

    move-result v3

    if-eqz v3, :cond_1

    sget-object v3, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    goto :goto_1

    :cond_1
    sget-object v3, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    :goto_1
    move-object v11, v3

    .line 59
    invoke-virtual {v12, v11}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getTransformer(Lcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/Transformer;

    move-result-object v10

    .line 61
    invoke-virtual {v12}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getScaleX()F

    move-result v3

    div-float v3, p2, v3

    .line 62
    invoke-virtual {v12}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getScaleY()F

    move-result v5

    div-float v5, p3, v5

    .line 64
    invoke-virtual {v12}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getCenter()Lcom/github/mikephil/charting/utils/MPPointF;

    move-result-object v6

    .line 65
    iget v7, v6, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    iget v6, v6, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    invoke-virtual {v12, v7, v6, v11}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getValuesByTouchPoint(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/MPPointD;

    move-result-object v6

    .line 67
    iget-boolean v7, v2, Lcom/github/wuxudong/rncharts/charts/ChartHolder;->syncX:Z

    const/high16 v8, 0x3f800000    # 1.0f

    if-eqz v7, :cond_2

    goto :goto_2

    :cond_2
    move v3, v8

    .line 68
    :goto_2
    iget-boolean v7, v2, Lcom/github/wuxudong/rncharts/charts/ChartHolder;->syncY:Z

    if-eqz v7, :cond_3

    move v7, v5

    goto :goto_3

    :cond_3
    move v7, v8

    .line 70
    :goto_3
    iget-boolean v5, v2, Lcom/github/wuxudong/rncharts/charts/ChartHolder;->syncX:Z

    if-eqz v5, :cond_4

    move/from16 v8, p4

    goto :goto_4

    :cond_4
    iget-wide v8, v6, Lcom/github/mikephil/charting/utils/MPPointD;->x:D

    double-to-float v5, v8

    move v8, v5

    .line 71
    :goto_4
    iget-boolean v2, v2, Lcom/github/wuxudong/rncharts/charts/ChartHolder;->syncY:Z

    if-eqz v2, :cond_5

    move/from16 v9, p5

    goto :goto_5

    :cond_5
    iget-wide v5, v6, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    double-to-float v2, v5

    move v9, v2

    .line 73
    :goto_5
    invoke-virtual {v12}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getViewPortHandler()Lcom/github/mikephil/charting/utils/ViewPortHandler;

    move-result-object v5

    move v6, v3

    invoke-static/range {v5 .. v12}, Lcom/github/mikephil/charting/jobs/ZoomJob;->getInstance(Lcom/github/mikephil/charting/utils/ViewPortHandler;FFFFLcom/github/mikephil/charting/utils/Transformer;Lcom/github/mikephil/charting/components/YAxis$AxisDependency;Landroid/view/View;)Lcom/github/mikephil/charting/jobs/ZoomJob;

    move-result-object v2

    invoke-virtual {v2}, Lcom/github/mikephil/charting/jobs/ZoomJob;->run()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    goto/16 :goto_0

    .line 79
    :cond_6
    monitor-exit v1

    return-void

    :catchall_0
    move-exception v0

    monitor-exit v1

    throw v0
.end method
