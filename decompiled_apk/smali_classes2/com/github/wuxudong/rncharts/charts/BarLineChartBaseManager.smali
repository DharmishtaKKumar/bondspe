.class public abstract Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;
.super Lcom/github/wuxudong/rncharts/charts/YAxisChartBase;
.source "BarLineChartBaseManager.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Lcom/github/mikephil/charting/charts/BarLineChartBase;",
        "U:",
        "Lcom/github/mikephil/charting/data/Entry;",
        ">",
        "Lcom/github/wuxudong/rncharts/charts/YAxisChartBase<",
        "TT;TU;>;"
    }
.end annotation


# instance fields
.field private extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 51
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/YAxisChartBase;-><init>()V

    .line 53
    new-instance v0, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;-><init>()V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    return-void
.end method

.method private getVisibleYRange(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/github/mikephil/charting/components/YAxis$AxisDependency;)D
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Lcom/github/mikephil/charting/components/YAxis$AxisDependency;",
            ")D"
        }
    .end annotation

    .line 385
    invoke-virtual {p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getViewPortHandler()Lcom/github/mikephil/charting/utils/ViewPortHandler;

    move-result-object v0

    invoke-virtual {v0}, Lcom/github/mikephil/charting/utils/ViewPortHandler;->getContentRect()Landroid/graphics/RectF;

    move-result-object v0

    .line 387
    iget v1, v0, Landroid/graphics/RectF;->right:F

    iget v2, v0, Landroid/graphics/RectF;->top:F

    invoke-virtual {p1, v1, v2, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getValuesByTouchPoint(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/MPPointD;

    move-result-object v1

    iget-wide v1, v1, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    iget v3, v0, Landroid/graphics/RectF;->left:F

    iget v0, v0, Landroid/graphics/RectF;->bottom:F

    .line 388
    invoke-virtual {p1, v3, v0, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getValuesByTouchPoint(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/MPPointD;

    move-result-object p1

    iget-wide p1, p1, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    sub-double/2addr v1, p1

    return-wide v1
.end method

.method private setDataAndLockIndex(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 18
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            ")V"
        }
    .end annotation

    move-object/from16 v1, p0

    move-object/from16 v0, p1

    .line 338
    invoke-virtual/range {p1 .. p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getAxisLeft()Lcom/github/mikephil/charting/components/YAxis;

    move-result-object v2

    invoke-virtual {v2}, Lcom/github/mikephil/charting/components/YAxis;->isEnabled()Z

    move-result v2

    if-eqz v2, :cond_0

    sget-object v2, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    goto :goto_0

    :cond_0
    sget-object v2, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    :goto_0
    move-object v8, v2

    .line 339
    invoke-virtual {v0, v8}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getTransformer(Lcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/Transformer;

    move-result-object v7

    .line 341
    invoke-virtual/range {p1 .. p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getViewPortHandler()Lcom/github/mikephil/charting/utils/ViewPortHandler;

    move-result-object v2

    invoke-virtual {v2}, Lcom/github/mikephil/charting/utils/ViewPortHandler;->getContentRect()Landroid/graphics/RectF;

    move-result-object v2

    .line 342
    invoke-virtual {v2}, Landroid/graphics/RectF;->centerX()F

    move-result v3

    .line 343
    invoke-virtual {v2}, Landroid/graphics/RectF;->centerY()F

    move-result v2

    .line 345
    invoke-virtual {v0, v3, v2, v8}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getValuesByTouchPoint(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/MPPointD;

    move-result-object v4

    .line 346
    invoke-virtual/range {p1 .. p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getVisibleXRange()F

    move-result v5

    float-to-double v5, v5

    .line 347
    invoke-direct {v1, v0, v8}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->getVisibleYRange(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/github/mikephil/charting/components/YAxis$AxisDependency;)D

    move-result-wide v9

    .line 349
    invoke-virtual/range {p0 .. p0}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->getDataExtract()Lcom/github/wuxudong/rncharts/data/DataExtract;

    move-result-object v11

    move-object/from16 v12, p2

    invoke-virtual {v11, v0, v12}, Lcom/github/wuxudong/rncharts/data/DataExtract;->extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/ChartData;

    move-result-object v11

    invoke-virtual {v0, v11}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setData(Lcom/github/mikephil/charting/data/ChartData;)V

    .line 350
    iget-object v11, v1, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    invoke-virtual {v11, v0}, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->getExtraProperties(Lcom/github/mikephil/charting/charts/BarLineChartBase;)Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;

    move-result-object v11

    iget-object v11, v11, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->savedVisibleRange:Lcom/facebook/react/bridge/ReadableMap;

    if-eqz v11, :cond_1

    .line 352
    invoke-direct {v1, v0, v11}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->updateVisibleRange(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 355
    :cond_1
    iget-wide v11, v4, Lcom/github/mikephil/charting/utils/MPPointD;->x:D

    double-to-float v11, v11

    iget-wide v12, v4, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    double-to-float v12, v12

    invoke-virtual {v7, v11, v12}, Lcom/github/mikephil/charting/utils/Transformer;->getPixelForValues(FF)Lcom/github/mikephil/charting/utils/MPPointD;

    move-result-object v11

    .line 358
    iget-wide v12, v11, Lcom/github/mikephil/charting/utils/MPPointD;->x:D

    float-to-double v14, v3

    sub-double/2addr v12, v14

    .line 359
    iget-wide v14, v11, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    float-to-double v2, v2

    sub-double/2addr v14, v2

    .line 361
    invoke-virtual/range {p1 .. p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getVisibleXRange()F

    move-result v2

    float-to-double v2, v2

    .line 362
    invoke-direct {v1, v0, v8}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->getVisibleYRange(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/github/mikephil/charting/components/YAxis$AxisDependency;)D

    move-result-wide v16

    div-double/2addr v2, v5

    div-double v5, v16, v9

    .line 367
    invoke-virtual/range {p1 .. p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getViewPortHandler()Lcom/github/mikephil/charting/utils/ViewPortHandler;

    move-result-object v9

    double-to-float v3, v2

    double-to-float v5, v5

    iget-wide v10, v4, Lcom/github/mikephil/charting/utils/MPPointD;->x:D

    double-to-float v6, v10

    iget-wide v10, v4, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    double-to-float v10, v10

    move-object v2, v9

    move v4, v5

    move v5, v6

    move v6, v10

    move-object/from16 v9, p1

    invoke-static/range {v2 .. v9}, Lcom/github/mikephil/charting/jobs/ZoomJob;->getInstance(Lcom/github/mikephil/charting/utils/ViewPortHandler;FFFFLcom/github/mikephil/charting/utils/Transformer;Lcom/github/mikephil/charting/components/YAxis$AxisDependency;Landroid/view/View;)Lcom/github/mikephil/charting/jobs/ZoomJob;

    move-result-object v2

    invoke-virtual {v2}, Lcom/github/mikephil/charting/jobs/ZoomJob;->run()V

    .line 372
    :try_start_0
    const-class v2, Lcom/github/mikephil/charting/listener/BarLineChartTouchListener;

    const-string v3, "mTouchStartPoint"

    invoke-virtual {v2, v3}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    move-result-object v2

    const/4 v3, 0x1

    .line 373
    invoke-virtual {v2, v3}, Ljava/lang/reflect/Field;->setAccessible(Z)V

    .line 374
    invoke-virtual/range {p1 .. p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getOnTouchListener()Lcom/github/mikephil/charting/listener/ChartTouchListener;

    move-result-object v0

    invoke-virtual {v2, v0}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lcom/github/mikephil/charting/utils/MPPointF;

    .line 376
    iget v2, v0, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    float-to-double v2, v2

    add-double/2addr v2, v12

    double-to-float v2, v2

    iput v2, v0, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    .line 377
    iget v2, v0, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    float-to-double v2, v2

    add-double/2addr v2, v14

    double-to-float v2, v2

    iput v2, v0, Lcom/github/mikephil/charting/utils/MPPointF;->y:F
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_1

    :catch_0
    move-exception v0

    .line 379
    invoke-virtual {v0}, Ljava/lang/Exception;->printStackTrace()V

    :goto_1
    return-void
.end method

.method private updateVisibleRange(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 6

    .line 114
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "x"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    const-string v2, "max"

    const-string v3, "min"

    if-eqz v0, :cond_1

    .line 115
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v0

    .line 116
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-static {v0, v1, v3}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 117
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v4

    double-to-float v1, v4

    invoke-virtual {p1, v1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setVisibleXRangeMinimum(F)V

    .line 120
    :cond_0
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-static {v0, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_1

    .line 121
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setVisibleXRangeMaximum(F)V

    .line 125
    :cond_1
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "y"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_5

    .line 126
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p2

    .line 128
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "left"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    .line 129
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v0

    .line 130
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-static {v0, v1, v3}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_2

    .line 131
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v4

    double-to-float v1, v4

    sget-object v4, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    invoke-virtual {p1, v1, v4}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setVisibleYRangeMinimum(FLcom/github/mikephil/charting/components/YAxis$AxisDependency;)V

    .line 134
    :cond_2
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-static {v0, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_3

    .line 135
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    sget-object v1, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    invoke-virtual {p1, v0, v1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setVisibleYRangeMaximum(FLcom/github/mikephil/charting/components/YAxis$AxisDependency;)V

    .line 139
    :cond_3
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "right"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_5

    .line 140
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p2

    .line 141
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-static {p2, v0, v3}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_4

    .line 142
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    sget-object v1, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    invoke-virtual {p1, v0, v1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setVisibleYRangeMinimum(FLcom/github/mikephil/charting/components/YAxis$AxisDependency;)V

    .line 145
    :cond_4
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-static {p2, v0, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_5

    .line 146
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p2, v0

    sget-object v0, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    invoke-virtual {p1, p2, v0}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setVisibleYRangeMaximum(FLcom/github/mikephil/charting/components/YAxis$AxisDependency;)V

    :cond_5
    return-void
.end method


# virtual methods
.method public getCommandsMap()Ljava/util/Map;
    .locals 14
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation

    .annotation runtime Ljavax/annotation/Nullable;
    .end annotation

    .line 282
    invoke-super {p0}, Lcom/github/wuxudong/rncharts/charts/YAxisChartBase;->getCommandsMap()Ljava/util/Map;

    move-result-object v0

    const/4 v1, 0x1

    .line 285
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v3

    const/4 v1, 0x2

    .line 286
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v5

    const/4 v1, 0x3

    .line 287
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v7

    const/4 v1, 0x7

    .line 288
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v9

    const/16 v1, 0x8

    .line 289
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v11

    const/16 v1, 0x9

    .line 290
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v13

    const-string v2, "moveViewTo"

    const-string v4, "moveViewToX"

    const-string v6, "moveViewToAnimated"

    const-string v8, "fitScreen"

    const-string v10, "highlights"

    const-string v12, "setDataAndLockIndex"

    .line 284
    invoke-static/range {v2 .. v13}, Lcom/facebook/react/common/MapBuilder;->of(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    move-result-object v1

    if-eqz v0, :cond_0

    .line 293
    invoke-interface {v1, v0}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    :cond_0
    return-object v1
.end method

.method protected onAfterDataSetChanged(Lcom/github/mikephil/charting/charts/BarLineChartBase;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;)V"
        }
    .end annotation

    .line 394
    invoke-super {p0, p1}, Lcom/github/wuxudong/rncharts/charts/YAxisChartBase;->onAfterDataSetChanged(Lcom/github/mikephil/charting/charts/Chart;)V

    .line 396
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    invoke-virtual {v0, p1}, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->getExtraProperties(Lcom/github/mikephil/charting/charts/BarLineChartBase;)Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;

    move-result-object v0

    .line 398
    iget-object v1, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->savedVisibleRange:Lcom/facebook/react/bridge/ReadableMap;

    if-eqz v1, :cond_0

    .line 399
    iget-object v1, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->savedVisibleRange:Lcom/facebook/react/bridge/ReadableMap;

    invoke-direct {p0, p1, v1}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->updateVisibleRange(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 403
    :cond_0
    iget-object v1, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->group:Ljava/lang/String;

    if-eqz v1, :cond_2

    iget-object v1, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->identifier:Ljava/lang/String;

    if-eqz v1, :cond_2

    .line 404
    invoke-virtual {p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getOnChartGestureListener()Lcom/github/mikephil/charting/listener/OnChartGestureListener;

    move-result-object v1

    if-eqz v1, :cond_1

    .line 406
    instance-of v2, v1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    if-eqz v2, :cond_1

    .line 407
    check-cast v1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    .line 408
    iget-object v2, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->group:Ljava/lang/String;

    invoke-virtual {v1, v2}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->setGroup(Ljava/lang/String;)V

    .line 409
    iget-object v2, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->identifier:Ljava/lang/String;

    invoke-virtual {v1, v2}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->setIdentifier(Ljava/lang/String;)V

    .line 412
    :cond_1
    iget-object v1, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->group:Ljava/lang/String;

    iget-object v2, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->identifier:Ljava/lang/String;

    iget-boolean v3, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->syncX:Z

    iget-boolean v0, v0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->syncY:Z

    invoke-static {v1, v2, p1, v3, v0}, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->addChart(Ljava/lang/String;Ljava/lang/String;Lcom/github/mikephil/charting/charts/BarLineChartBase;ZZ)V

    :cond_2
    return-void
.end method

.method protected bridge synthetic onAfterDataSetChanged(Lcom/github/mikephil/charting/charts/Chart;)V
    .locals 0

    .line 51
    check-cast p1, Lcom/github/mikephil/charting/charts/BarLineChartBase;

    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->onAfterDataSetChanged(Lcom/github/mikephil/charting/charts/BarLineChartBase;)V

    return-void
.end method

.method public bridge synthetic receiveCommand(Landroid/view/View;ILcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .param p3    # Lcom/facebook/react/bridge/ReadableArray;
        .annotation runtime Ljavax/annotation/Nullable;
        .end annotation
    .end param

    .line 51
    check-cast p1, Lcom/github/mikephil/charting/charts/BarLineChartBase;

    invoke-virtual {p0, p1, p2, p3}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->receiveCommand(Lcom/github/mikephil/charting/charts/BarLineChartBase;ILcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public receiveCommand(Lcom/github/mikephil/charting/charts/BarLineChartBase;ILcom/facebook/react/bridge/ReadableArray;)V
    .locals 12
    .param p3    # Lcom/facebook/react/bridge/ReadableArray;
        .annotation runtime Ljavax/annotation/Nullable;
        .end annotation
    .end param
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;I",
            "Lcom/facebook/react/bridge/ReadableArray;",
            ")V"
        }
    .end annotation

    const/4 v0, 0x3

    const-string v1, "right"

    const/4 v2, 0x2

    const/4 v3, 0x1

    const/4 v4, 0x0

    packed-switch p2, :pswitch_data_0

    .line 334
    :pswitch_0
    invoke-super {p0, p1, p2, p3}, Lcom/github/wuxudong/rncharts/charts/YAxisChartBase;->receiveCommand(Landroid/view/View;ILcom/facebook/react/bridge/ReadableArray;)V

    return-void

    .line 330
    :pswitch_1
    invoke-interface {p3, v4}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p2

    invoke-direct {p0, p1, p2}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->setDataAndLockIndex(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void

    .line 326
    :pswitch_2
    invoke-interface {p3, v4}, Lcom/facebook/react/bridge/ReadableArray;->getArray(I)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object p2

    invoke-virtual {p0, p1, p2}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->setHighlights(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void

    .line 322
    :pswitch_3
    invoke-virtual {p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->fitScreen()V

    return-void

    .line 318
    :pswitch_4
    invoke-interface {p3, v4}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide v4

    double-to-float v7, v4

    invoke-interface {p3, v3}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide v3

    double-to-float v8, v3

    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    move-result-object p2

    invoke-virtual {p2, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result p2

    if-eqz p2, :cond_0

    sget-object p2, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    goto :goto_0

    :cond_0
    sget-object p2, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    :goto_0
    move-object v9, p2

    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    move-result p2

    int-to-long v10, p2

    move-object v6, p1

    invoke-virtual/range {v6 .. v11}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->centerViewToAnimated(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;J)V

    return-void

    .line 314
    :pswitch_5
    invoke-interface {p3, v4}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide v4

    double-to-float p2, v4

    invoke-interface {p3, v3}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide v3

    double-to-float v0, v3

    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    move-result-object p3

    invoke-virtual {p3, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result p3

    if-eqz p3, :cond_1

    sget-object p3, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    goto :goto_1

    :cond_1
    sget-object p3, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    :goto_1
    invoke-virtual {p1, p2, v0, p3}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->centerViewTo(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)V

    return-void

    .line 310
    :pswitch_6
    invoke-interface {p3, v4}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide v4

    double-to-float v7, v4

    invoke-interface {p3, v3}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide v3

    double-to-float v8, v3

    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    move-result-object p2

    invoke-virtual {p2, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result p2

    if-eqz p2, :cond_2

    sget-object p2, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    goto :goto_2

    :cond_2
    sget-object p2, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    :goto_2
    move-object v9, p2

    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    move-result p2

    int-to-long v10, p2

    move-object v6, p1

    invoke-virtual/range {v6 .. v11}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->moveViewToAnimated(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;J)V

    return-void

    .line 306
    :pswitch_7
    invoke-interface {p3, v4}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide p2

    double-to-float p2, p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->moveViewToX(F)V

    return-void

    .line 302
    :pswitch_8
    invoke-interface {p3, v4}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide v4

    double-to-float p2, v4

    invoke-interface {p3, v3}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide v3

    double-to-float v0, v3

    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    move-result-object p3

    invoke-virtual {p3, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result p3

    if-eqz p3, :cond_3

    sget-object p3, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    goto :goto_3

    :cond_3
    sget-object p3, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    :goto_3
    invoke-virtual {p1, p2, v0, p3}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->moveViewTo(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)V

    return-void

    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
    .end packed-switch
.end method

.method public setAutoScaleMinMaxEnabled(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "autoScaleMinMaxEnabled"
    .end annotation

    .line 154
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setAutoScaleMinMaxEnabled(Z)V

    return-void
.end method

.method public setBorderColor(Lcom/github/mikephil/charting/charts/BarLineChartBase;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "borderColor"
    .end annotation

    .line 93
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    move-result p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setBorderColor(I)V

    return-void
.end method

.method public setBorderWidth(Lcom/github/mikephil/charting/charts/BarLineChartBase;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "borderWidth"
    .end annotation

    .line 98
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setBorderWidth(F)V

    return-void
.end method

.method public setDoubleTapToZoomEnabled(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "doubleTapToZoomEnabled"
    .end annotation

    .line 194
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setDoubleTapToZoomEnabled(Z)V

    return-void
.end method

.method public setDragEnabled(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "dragEnabled"
    .end annotation

    .line 169
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setDragEnabled(Z)V

    return-void
.end method

.method public setDrawBorders(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawBorders"
    .end annotation

    .line 88
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setDrawBorders(Z)V

    return-void
.end method

.method public setDrawGridBackground(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawGridBackground"
    .end annotation

    .line 78
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setDrawGridBackground(Z)V

    return-void
.end method

.method public setExtraOffsets(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 10
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "extraOffsets"
    .end annotation

    .line 244
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "left"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    const-wide/16 v2, 0x0

    if-eqz v0, :cond_0

    .line 245
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    goto :goto_0

    :cond_0
    move-wide v0, v2

    .line 247
    :goto_0
    sget-object v4, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v5, "top"

    invoke-static {p2, v4, v5}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v4

    if-eqz v4, :cond_1

    .line 248
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v4

    goto :goto_1

    :cond_1
    move-wide v4, v2

    .line 250
    :goto_1
    sget-object v6, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v7, "right"

    invoke-static {p2, v6, v7}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v6

    if-eqz v6, :cond_2

    .line 251
    invoke-interface {p2, v7}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v6

    goto :goto_2

    :cond_2
    move-wide v6, v2

    .line 253
    :goto_2
    sget-object v8, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v9, "bottom"

    invoke-static {p2, v8, v9}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v8

    if-eqz v8, :cond_3

    .line 254
    invoke-interface {p2, v9}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    :cond_3
    double-to-float p2, v0

    double-to-float v0, v4

    double-to-float v1, v6

    double-to-float v2, v2

    .line 256
    invoke-virtual {p1, p2, v0, v1, v2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setExtraOffsets(FFFF)V

    return-void
.end method

.method public setGridBackgroundColor(Lcom/github/mikephil/charting/charts/BarLineChartBase;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "gridBackgroundColor"
    .end annotation

    .line 83
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    move-result p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setGridBackgroundColor(I)V

    return-void
.end method

.method public setGroup(Lcom/github/mikephil/charting/charts/BarLineChartBase;Ljava/lang/String;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "group"
    .end annotation

    .line 261
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    invoke-virtual {v0, p1}, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->getExtraProperties(Lcom/github/mikephil/charting/charts/BarLineChartBase;)Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;

    move-result-object p1

    iput-object p2, p1, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->group:Ljava/lang/String;

    return-void
.end method

.method public setHighlightPerDragEnabled(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "highlightPerDragEnabled"
    .end annotation

    .line 174
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setHighlightPerDragEnabled(Z)V

    return-void
.end method

.method public setIdentifier(Lcom/github/mikephil/charting/charts/BarLineChartBase;Ljava/lang/String;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "identifier"
    .end annotation

    .line 266
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    invoke-virtual {v0, p1}, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->getExtraProperties(Lcom/github/mikephil/charting/charts/BarLineChartBase;)Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;

    move-result-object p1

    iput-object p2, p1, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->identifier:Ljava/lang/String;

    return-void
.end method

.method public setKeepPositionOnRotation(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "keepPositionOnRotation"
    .end annotation

    .line 159
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setKeepPositionOnRotation(Z)V

    return-void
.end method

.method public setMaxHighlightDistance(Lcom/github/mikephil/charting/charts/BarLineChartBase;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "maxHighlightDistance"
    .end annotation

    .line 73
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setMaxHighlightDistance(F)V

    return-void
.end method

.method public setMaxVisibleValueCount(Lcom/github/mikephil/charting/charts/BarLineChartBase;I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "maxVisibleValueCount"
    .end annotation

    .line 103
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setMaxVisibleValueCount(I)V

    return-void
.end method

.method public setPinchZoom(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "pinchZoom"
    .end annotation

    .line 189
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setPinchZoom(Z)V

    return-void
.end method

.method public setScaleEnabled(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "scaleEnabled"
    .end annotation

    .line 164
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setScaleEnabled(Z)V

    return-void
.end method

.method public setScaleXEnabled(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "scaleXEnabled"
    .end annotation

    .line 179
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setScaleXEnabled(Z)V

    return-void
.end method

.method public setScaleYEnabled(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "scaleYEnabled"
    .end annotation

    .line 184
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setScaleYEnabled(Z)V

    return-void
.end method

.method public setSyncX(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 1
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "syncX"
    .end annotation

    .line 271
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    invoke-virtual {v0, p1}, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->getExtraProperties(Lcom/github/mikephil/charting/charts/BarLineChartBase;)Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;

    move-result-object p1

    iput-boolean p2, p1, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->syncX:Z

    return-void
.end method

.method public setSyncY(Lcom/github/mikephil/charting/charts/BarLineChartBase;Z)V
    .locals 1
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "syncY"
    .end annotation

    .line 276
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    invoke-virtual {v0, p1}, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->getExtraProperties(Lcom/github/mikephil/charting/charts/BarLineChartBase;)Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;

    move-result-object p1

    iput-boolean p2, p1, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->syncY:Z

    return-void
.end method

.method public setViewPortOffsets(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 10
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "viewPortOffsets"
    .end annotation

    .line 225
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "left"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    const-wide/16 v2, 0x0

    if-eqz v0, :cond_0

    .line 226
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    goto :goto_0

    :cond_0
    move-wide v0, v2

    .line 228
    :goto_0
    sget-object v4, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v5, "top"

    invoke-static {p2, v4, v5}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v4

    if-eqz v4, :cond_1

    .line 229
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v4

    goto :goto_1

    :cond_1
    move-wide v4, v2

    .line 231
    :goto_1
    sget-object v6, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v7, "right"

    invoke-static {p2, v6, v7}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v6

    if-eqz v6, :cond_2

    .line 232
    invoke-interface {p2, v7}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v6

    goto :goto_2

    :cond_2
    move-wide v6, v2

    .line 234
    :goto_2
    sget-object v8, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v9, "bottom"

    invoke-static {p2, v8, v9}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v8

    if-eqz v8, :cond_3

    .line 235
    invoke-interface {p2, v9}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    :cond_3
    double-to-float p2, v0

    double-to-float v0, v4

    double-to-float v1, v6

    double-to-float v2, v2

    .line 237
    invoke-virtual {p1, p2, v0, v1, v2}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->setViewPortOffsets(FFFF)V

    return-void
.end method

.method public setVisibleXRangeMinimum(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "visibleRange"
    .end annotation

    .line 109
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->extraPropertiesHolder:Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;

    invoke-virtual {v0, p1}, Lcom/github/wuxudong/rncharts/charts/ExtraPropertiesHolder;->getExtraProperties(Lcom/github/mikephil/charting/charts/BarLineChartBase;)Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;

    move-result-object p1

    iput-object p2, p1, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->savedVisibleRange:Lcom/facebook/react/bridge/ReadableMap;

    return-void
.end method

.method public setYAxis(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 4

    .line 57
    move-object v0, p1

    check-cast v0, Lcom/github/mikephil/charting/charts/BarLineChartBase;

    .line 59
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "left"

    invoke-static {p2, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 60
    invoke-virtual {v0}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getAxisLeft()Lcom/github/mikephil/charting/components/YAxis;

    move-result-object v1

    .line 61
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v3

    invoke-virtual {p0, p1, v1, v3}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->setCommonAxisConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/components/AxisBase;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 62
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v2

    invoke-virtual {p0, v1, v2}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->setYAxisConfig(Lcom/github/mikephil/charting/components/YAxis;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 64
    :cond_0
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "right"

    invoke-static {p2, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_1

    .line 65
    invoke-virtual {v0}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getAxisRight()Lcom/github/mikephil/charting/components/YAxis;

    move-result-object v0

    .line 66
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v1

    invoke-virtual {p0, p1, v0, v1}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->setCommonAxisConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/components/AxisBase;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 67
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p1

    invoke-virtual {p0, v0, p1}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;->setYAxisConfig(Lcom/github/mikephil/charting/components/YAxis;Lcom/facebook/react/bridge/ReadableMap;)V

    :cond_1
    return-void
.end method

.method public setZoom(Lcom/github/mikephil/charting/charts/BarLineChartBase;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 11
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "zoom"
    .end annotation

    .line 199
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "scaleX"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "scaleY"

    .line 200
    invoke-static {p2, v0, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v3, "xValue"

    .line 201
    invoke-static {p2, v0, v3}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v4, "yValue"

    .line 202
    invoke-static {p2, v0, v4}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 204
    sget-object v0, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    const-string v5, "axisDependency"

    .line 205
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    move-result v6

    if-eqz v6, :cond_0

    .line 206
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v5

    const-string v6, "RIGHT"

    invoke-virtual {v5, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result v5

    if-eqz v5, :cond_0

    .line 207
    sget-object v0, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->RIGHT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    :cond_0
    move-object v10, v0

    .line 211
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getScaleX()F

    move-result v1

    div-float v6, v0, v1

    .line 212
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getScaleY()F

    move-result v1

    div-float v7, v0, v1

    .line 213
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v8, v0

    .line 214
    invoke-interface {p2, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v9, v0

    move-object v5, p1

    .line 210
    invoke-virtual/range {v5 .. v10}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->zoom(FFFFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)V

    :cond_1
    return-void
.end method
