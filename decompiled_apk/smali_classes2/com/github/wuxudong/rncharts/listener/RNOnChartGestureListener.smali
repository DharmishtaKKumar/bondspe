.class public Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;
.super Ljava/lang/Object;
.source "RNOnChartGestureListener.java"

# interfaces
.implements Lcom/github/mikephil/charting/listener/OnChartGestureListener;


# instance fields
.field private group:Ljava/lang/String;

.field private identifier:Ljava/lang/String;

.field private mWeakChart:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Lcom/github/mikephil/charting/charts/Chart;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/github/mikephil/charting/charts/Chart;)V
    .locals 1

    .line 32
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    const/4 v0, 0x0

    .line 28
    iput-object v0, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->group:Ljava/lang/String;

    .line 30
    iput-object v0, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->identifier:Ljava/lang/String;

    .line 33
    new-instance v0, Ljava/lang/ref/WeakReference;

    invoke-direct {v0, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->mWeakChart:Ljava/lang/ref/WeakReference;

    return-void
.end method

.method private getEvent(Ljava/lang/String;Landroid/view/MotionEvent;Lcom/github/mikephil/charting/charts/Chart;)Lcom/facebook/react/bridge/WritableMap;
    .locals 10

    .line 100
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    move-result-object p2

    const-string v0, "action"

    .line 102
    invoke-interface {p2, v0, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 104
    instance-of p1, p3, Lcom/github/mikephil/charting/charts/BarLineChartBase;

    if-eqz p1, :cond_0

    .line 105
    move-object p1, p3

    check-cast p1, Lcom/github/mikephil/charting/charts/BarLineChartBase;

    .line 106
    invoke-virtual {p3}, Lcom/github/mikephil/charting/charts/Chart;->getViewPortHandler()Lcom/github/mikephil/charting/utils/ViewPortHandler;

    move-result-object v0

    .line 107
    invoke-virtual {p3}, Lcom/github/mikephil/charting/charts/Chart;->getScaleX()F

    move-result v1

    float-to-double v1, v1

    const-string v3, "scaleX"

    invoke-interface {p2, v3, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 108
    invoke-virtual {p3}, Lcom/github/mikephil/charting/charts/Chart;->getScaleY()F

    move-result v1

    float-to-double v1, v1

    const-string v3, "scaleY"

    invoke-interface {p2, v3, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 110
    invoke-virtual {v0}, Lcom/github/mikephil/charting/utils/ViewPortHandler;->getContentCenter()Lcom/github/mikephil/charting/utils/MPPointF;

    move-result-object v1

    invoke-virtual {v1}, Lcom/github/mikephil/charting/utils/MPPointF;->getX()F

    move-result v1

    invoke-virtual {v0}, Lcom/github/mikephil/charting/utils/ViewPortHandler;->getContentCenter()Lcom/github/mikephil/charting/utils/MPPointF;

    move-result-object v2

    invoke-virtual {v2}, Lcom/github/mikephil/charting/utils/MPPointF;->getY()F

    move-result v2

    sget-object v3, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    invoke-virtual {p1, v1, v2, v3}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getValuesByTouchPoint(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/MPPointD;

    move-result-object v1

    .line 111
    iget-wide v2, v1, Lcom/github/mikephil/charting/utils/MPPointD;->x:D

    const-string v4, "centerX"

    invoke-interface {p2, v4, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 112
    iget-wide v2, v1, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    const-string v4, "centerY"

    invoke-interface {p2, v4, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 114
    invoke-virtual {v0}, Lcom/github/mikephil/charting/utils/ViewPortHandler;->contentLeft()F

    move-result v2

    invoke-virtual {v0}, Lcom/github/mikephil/charting/utils/ViewPortHandler;->contentBottom()F

    move-result v3

    sget-object v4, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    invoke-virtual {p1, v2, v3, v4}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getValuesByTouchPoint(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/MPPointD;

    move-result-object v2

    .line 115
    invoke-virtual {v0}, Lcom/github/mikephil/charting/utils/ViewPortHandler;->contentRight()F

    move-result v3

    invoke-virtual {v0}, Lcom/github/mikephil/charting/utils/ViewPortHandler;->contentTop()F

    move-result v0

    sget-object v4, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->LEFT:Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    invoke-virtual {p1, v3, v0, v4}, Lcom/github/mikephil/charting/charts/BarLineChartBase;->getValuesByTouchPoint(FFLcom/github/mikephil/charting/components/YAxis$AxisDependency;)Lcom/github/mikephil/charting/utils/MPPointD;

    move-result-object p1

    .line 117
    iget-wide v3, v2, Lcom/github/mikephil/charting/utils/MPPointD;->x:D

    const-string v0, "left"

    invoke-interface {p2, v0, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 118
    iget-wide v2, v2, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    const-string v0, "bottom"

    invoke-interface {p2, v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 119
    iget-wide v2, p1, Lcom/github/mikephil/charting/utils/MPPointD;->x:D

    const-string v0, "right"

    invoke-interface {p2, v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 120
    iget-wide v2, p1, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    const-string p1, "top"

    invoke-interface {p2, p1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 122
    iget-object v4, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->group:Ljava/lang/String;

    if-eqz v4, :cond_0

    iget-object v5, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->identifier:Ljava/lang/String;

    if-eqz v5, :cond_0

    .line 123
    invoke-virtual {p3}, Lcom/github/mikephil/charting/charts/Chart;->getScaleX()F

    move-result v6

    invoke-virtual {p3}, Lcom/github/mikephil/charting/charts/Chart;->getScaleY()F

    move-result v7

    iget-wide v2, v1, Lcom/github/mikephil/charting/utils/MPPointD;->x:D

    double-to-float v8, v2

    iget-wide v0, v1, Lcom/github/mikephil/charting/utils/MPPointD;->y:D

    double-to-float v9, v0

    invoke-static/range {v4 .. v9}, Lcom/github/wuxudong/rncharts/charts/ChartGroupHolder;->sync(Ljava/lang/String;Ljava/lang/String;FFFF)V

    :cond_0
    return-object p2
.end method

.method private sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V
    .locals 2

    .line 85
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->mWeakChart:Ljava/lang/ref/WeakReference;

    invoke-virtual {v0}, Ljava/lang/ref/WeakReference;->get()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lcom/github/mikephil/charting/charts/Chart;

    if-eqz v0, :cond_0

    .line 88
    invoke-direct {p0, p1, p2, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->getEvent(Ljava/lang/String;Landroid/view/MotionEvent;Lcom/github/mikephil/charting/charts/Chart;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    .line 90
    invoke-virtual {v0}, Lcom/github/mikephil/charting/charts/Chart;->getContext()Landroid/content/Context;

    move-result-object p2

    check-cast p2, Lcom/facebook/react/bridge/ReactContext;

    .line 91
    const-class v1, Lcom/facebook/react/uimanager/events/RCTEventEmitter;

    invoke-virtual {p2, v1}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    move-result-object p2

    check-cast p2, Lcom/facebook/react/uimanager/events/RCTEventEmitter;

    .line 92
    invoke-virtual {v0}, Lcom/github/mikephil/charting/charts/Chart;->getId()I

    move-result v0

    const-string v1, "topChange"

    .line 91
    invoke-interface {p2, v0, v1, p1}, Lcom/facebook/react/uimanager/events/RCTEventEmitter;->receiveEvent(ILjava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    :cond_0
    return-void
.end method


# virtual methods
.method public onChartDoubleTapped(Landroid/view/MotionEvent;)V
    .locals 1

    const-string v0, "doubleTapped"

    .line 61
    invoke-direct {p0, v0, p1}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V

    return-void
.end method

.method public onChartFling(Landroid/view/MotionEvent;Landroid/view/MotionEvent;FF)V
    .locals 0

    const-string p2, "chartFling"

    .line 71
    invoke-direct {p0, p2, p1}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V

    return-void
.end method

.method public onChartGestureEnd(Landroid/view/MotionEvent;Lcom/github/mikephil/charting/listener/ChartTouchListener$ChartGesture;)V
    .locals 0

    const-string p2, "chartGestureEnd"

    .line 51
    invoke-direct {p0, p2, p1}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V

    return-void
.end method

.method public onChartGestureStart(Landroid/view/MotionEvent;Lcom/github/mikephil/charting/listener/ChartTouchListener$ChartGesture;)V
    .locals 0

    const-string p2, "chartGestureStart"

    .line 46
    invoke-direct {p0, p2, p1}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V

    return-void
.end method

.method public onChartLongPressed(Landroid/view/MotionEvent;)V
    .locals 1

    const-string v0, "chartLongPress"

    .line 56
    invoke-direct {p0, v0, p1}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V

    return-void
.end method

.method public onChartScale(Landroid/view/MotionEvent;FF)V
    .locals 0

    const-string p2, "chartScaled"

    .line 76
    invoke-direct {p0, p2, p1}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V

    return-void
.end method

.method public onChartSingleTapped(Landroid/view/MotionEvent;)V
    .locals 1

    const-string v0, "chartSingleTap"

    .line 66
    invoke-direct {p0, v0, p1}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V

    return-void
.end method

.method public onChartTranslate(Landroid/view/MotionEvent;FF)V
    .locals 0

    const-string p2, "chartTranslated"

    .line 81
    invoke-direct {p0, p2, p1}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->sendEvent(Ljava/lang/String;Landroid/view/MotionEvent;)V

    return-void
.end method

.method public setGroup(Ljava/lang/String;)V
    .locals 0

    .line 37
    iput-object p1, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->group:Ljava/lang/String;

    return-void
.end method

.method public setIdentifier(Ljava/lang/String;)V
    .locals 0

    .line 41
    iput-object p1, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;->identifier:Ljava/lang/String;

    return-void
.end method
