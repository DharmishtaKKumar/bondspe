.class public final synthetic Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda0;
.super Ljava/lang/Object;

# interfaces
.implements Lio/sentry/JsonObjectDeserializer$NextValue;


# instance fields
.field public final synthetic f$0:Lio/sentry/JsonObjectDeserializer;

.field public final synthetic f$1:Lio/sentry/JsonObjectReader;


# direct methods
.method public synthetic constructor <init>(Lio/sentry/JsonObjectDeserializer;Lio/sentry/JsonObjectReader;)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda0;->f$0:Lio/sentry/JsonObjectDeserializer;

    iput-object p2, p0, Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda0;->f$1:Lio/sentry/JsonObjectReader;

    return-void
.end method


# virtual methods
.method public final nextValue()Ljava/lang/Object;
    .locals 2

    iget-object v0, p0, Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda0;->f$0:Lio/sentry/JsonObjectDeserializer;

    iget-object v1, p0, Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda0;->f$1:Lio/sentry/JsonObjectReader;

    invoke-virtual {v0, v1}, Lio/sentry/JsonObjectDeserializer;->lambda$parse$0$io-sentry-JsonObjectDeserializer(Lio/sentry/JsonObjectReader;)Ljava/lang/Object;

    move-result-object v0

    return-object v0
.end method
