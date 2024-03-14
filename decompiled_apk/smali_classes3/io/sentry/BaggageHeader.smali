.class public final Lio/sentry/BaggageHeader;
.super Ljava/lang/Object;
.source "BaggageHeader.java"


# static fields
.field public static final BAGGAGE_HEADER:Ljava/lang/String; = "baggage"


# instance fields
.field private final value:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lio/sentry/Baggage;)V
    .locals 0

    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    invoke-virtual {p1}, Lio/sentry/Baggage;->toHeaderString()Ljava/lang/String;

    move-result-object p1

    iput-object p1, p0, Lio/sentry/BaggageHeader;->value:Ljava/lang/String;

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;)V
    .locals 0

    .line 12
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 13
    iput-object p1, p0, Lio/sentry/BaggageHeader;->value:Ljava/lang/String;

    return-void
.end method


# virtual methods
.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "baggage"

    return-object v0
.end method

.method public getValue()Ljava/lang/String;
    .locals 1

    .line 25
    iget-object v0, p0, Lio/sentry/BaggageHeader;->value:Ljava/lang/String;

    return-object v0
.end method
