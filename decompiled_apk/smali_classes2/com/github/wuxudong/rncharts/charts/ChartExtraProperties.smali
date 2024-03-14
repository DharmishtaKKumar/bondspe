.class Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;
.super Ljava/lang/Object;
.source "BarLineChartBaseManager.java"


# instance fields
.field public group:Ljava/lang/String;

.field public identifier:Ljava/lang/String;

.field public savedVisibleRange:Lcom/facebook/react/bridge/ReadableMap;

.field public syncX:Z

.field public syncY:Z


# direct methods
.method constructor <init>()V
    .locals 1

    .line 29
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    const/4 v0, 0x0

    .line 30
    iput-object v0, p0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->savedVisibleRange:Lcom/facebook/react/bridge/ReadableMap;

    .line 31
    iput-object v0, p0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->group:Ljava/lang/String;

    .line 32
    iput-object v0, p0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->identifier:Ljava/lang/String;

    const/4 v0, 0x1

    .line 33
    iput-boolean v0, p0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->syncX:Z

    const/4 v0, 0x0

    .line 34
    iput-boolean v0, p0, Lcom/github/wuxudong/rncharts/charts/ChartExtraProperties;->syncY:Z

    return-void
.end method
