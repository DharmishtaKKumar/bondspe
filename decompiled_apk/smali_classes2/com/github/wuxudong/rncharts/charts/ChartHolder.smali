.class Lcom/github/wuxudong/rncharts/charts/ChartHolder;
.super Ljava/lang/Object;
.source "ChartGroupHolder.java"


# instance fields
.field public chart:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Lcom/github/mikephil/charting/charts/BarLineChartBase;",
            ">;"
        }
    .end annotation
.end field

.field public syncX:Z

.field public syncY:Z


# direct methods
.method public constructor <init>(Ljava/lang/ref/WeakReference;ZZ)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/ref/WeakReference<",
            "Lcom/github/mikephil/charting/charts/BarLineChartBase;",
            ">;ZZ)V"
        }
    .end annotation

    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    iput-object p1, p0, Lcom/github/wuxudong/rncharts/charts/ChartHolder;->chart:Ljava/lang/ref/WeakReference;

    .line 21
    iput-boolean p2, p0, Lcom/github/wuxudong/rncharts/charts/ChartHolder;->syncX:Z

    .line 22
    iput-boolean p3, p0, Lcom/github/wuxudong/rncharts/charts/ChartHolder;->syncY:Z

    return-void
.end method
