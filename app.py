import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from sklearn.linear_model import LinearRegression, Ridge, Lasso, LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.cluster import KMeans, AgglomerativeClustering
from sklearn.decomposition import PCA, TruncatedSVD
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis as LDA
from sklearn.manifold import TSNE
from sklearn.preprocessing import MinMaxScaler
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score,
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    silhouette_score,
    davies_bouldin_score,
)

st.set_page_config(
    page_title="SMART AUTO ANALYTICS – Automobile Data Science",
    page_icon="🚗",
    layout="wide",
    initial_sidebar_state="expanded",
)

# Custom Navy & White Theme CSS
st.markdown(
    """
    <style>
    [data-testid="stSidebar"] {
        background: linear-gradient(180deg, #060f1e 0%, #0a1628 100%);
        color: #ffffff;
    }
    [data-testid="stSidebar"] * {
        color: #e2e8f0;
    }
    .stMetric {
        background-color: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 14px 18px;
        box-shadow: 0 2px 8px rgba(10, 22, 40, 0.05);
    }
    .hero-box {
        background: linear-gradient(135deg, #0a1628 0%, #162d4e 100%);
        color: #ffffff;
        padding: 24px 28px;
        border-radius: 14px;
        margin-bottom: 20px;
    }
    </style>
    """,
    unsafe_allow_html=True,
)

def format_inr(val):
    if pd.isna(val):
        return "₹0"
    val = int(round(val))
    s = str(abs(val))
    if len(s) > 3:
        last3 = s[-3:]
        rest = s[:-3]
        parts = []
        while len(rest) > 2:
            parts.append(rest[-2:])
            rest = rest[:-2]
        if rest:
            parts.append(rest)
        formatted = ",".join(reversed(parts)) + "," + last3
    else:
        formatted = s
    return f"{'-' if val < 0 else ''}₹{formatted}"

@st.cache_data
def load_auto_data():
    data = [
        {"Car_ID": "A01", "Brand": "Toyota", "Model": "Corolla Hybrid", "Body_Type": "Sedan", "Fuel_Type": "Hybrid", "Transmission": "Automatic", "Year": 2023, "Price_INR": 2150000, "Mileage_kmpl": 23.5, "Engine_CC": 1800, "Horsepower": 138, "KM_Driven": 12000},
        {"Car_ID": "A02", "Brand": "Honda", "Model": "Civic", "Body_Type": "Sedan", "Fuel_Type": "Petrol", "Transmission": "Automatic", "Year": 2022, "Price_INR": 1950000, "Mileage_kmpl": 17.8, "Engine_CC": 1500, "Horsepower": 158, "KM_Driven": 21000},
        {"Car_ID": "A03", "Brand": "Hyundai", "Model": "Creta", "Body_Type": "SUV", "Fuel_Type": "Diesel", "Transmission": "Manual", "Year": 2021, "Price_INR": 1650000, "Mileage_kmpl": 21.0, "Engine_CC": 1493, "Horsepower": 115, "KM_Driven": 34000},
        {"Car_ID": "A04", "Brand": "Tesla", "Model": "Model 3", "Body_Type": "Sedan", "Fuel_Type": "Electric", "Transmission": "Automatic", "Year": 2024, "Price_INR": 4200000, "Mileage_kmpl": 32.0, "Engine_CC": 0, "Horsepower": 283, "KM_Driven": 5000},
        {"Car_ID": "A05", "Brand": "BMW", "Model": "3 Series", "Body_Type": "Sedan", "Fuel_Type": "Petrol", "Transmission": "Automatic", "Year": 2023, "Price_INR": 4650000, "Mileage_kmpl": 14.2, "Engine_CC": 1998, "Horsepower": 255, "KM_Driven": 15000},
        {"Car_ID": "A06", "Brand": "Mercedes-Benz", "Model": "C-Class", "Body_Type": "Sedan", "Fuel_Type": "Diesel", "Transmission": "Automatic", "Year": 2022, "Price_INR": 4950000, "Mileage_kmpl": 16.5, "Engine_CC": 1993, "Horsepower": 200, "KM_Driven": 19000},
        {"Car_ID": "A07", "Brand": "Audi", "Model": "A4", "Body_Type": "Sedan", "Fuel_Type": "Petrol", "Transmission": "Automatic", "Year": 2023, "Price_INR": 4450000, "Mileage_kmpl": 15.8, "Engine_CC": 1984, "Horsepower": 190, "KM_Driven": 11000},
        {"Car_ID": "A08", "Brand": "Tata", "Model": "Nexon EV", "Body_Type": "SUV", "Fuel_Type": "Electric", "Transmission": "Automatic", "Year": 2024, "Price_INR": 1550000, "Mileage_kmpl": 29.0, "Engine_CC": 0, "Horsepower": 143, "KM_Driven": 4000},
        {"Car_ID": "A09", "Brand": "Mahindra", "Model": "XUV700", "Body_Type": "SUV", "Fuel_Type": "Diesel", "Transmission": "Automatic", "Year": 2023, "Price_INR": 2250000, "Mileage_kmpl": 16.0, "Engine_CC": 2184, "Horsepower": 182, "KM_Driven": 16000},
        {"Car_ID": "A10", "Brand": "Kia", "Model": "Seltos", "Body_Type": "SUV", "Fuel_Type": "Petrol", "Transmission": "Manual", "Year": 2022, "Price_INR": 1750000, "Mileage_kmpl": 17.0, "Engine_CC": 1497, "Horsepower": 115, "KM_Driven": 24000},
        {"Car_ID": "A11", "Brand": "Toyota", "Model": "Fortuner", "Body_Type": "SUV", "Fuel_Type": "Diesel", "Transmission": "Automatic", "Year": 2023, "Price_INR": 3850000, "Mileage_kmpl": 14.4, "Engine_CC": 2755, "Horsepower": 201, "KM_Driven": 13000},
        {"Car_ID": "A12", "Brand": "Honda", "Model": "City", "Body_Type": "Sedan", "Fuel_Type": "Petrol", "Transmission": "Manual", "Year": 2020, "Price_INR": 1280000, "Mileage_kmpl": 18.4, "Engine_CC": 1498, "Horsepower": 121, "KM_Driven": 42000},
        {"Car_ID": "A13", "Brand": "Hyundai", "Model": "i20", "Body_Type": "Hatchback", "Fuel_Type": "Petrol", "Transmission": "Manual", "Year": 2021, "Price_INR": 980000, "Mileage_kmpl": 20.2, "Engine_CC": 1197, "Horsepower": 83, "KM_Driven": 31000},
        {"Car_ID": "A14", "Brand": "BMW", "Model": "X5", "Body_Type": "SUV", "Fuel_Type": "Diesel", "Transmission": "Automatic", "Year": 2023, "Price_INR": 6250000, "Mileage_kmpl": 12.8, "Engine_CC": 2993, "Horsepower": 335, "KM_Driven": 9000},
        {"Car_ID": "A15", "Brand": "Mercedes-Benz", "Model": "GLE", "Body_Type": "SUV", "Fuel_Type": "Petrol", "Transmission": "Automatic", "Year": 2024, "Price_INR": 6850000, "Mileage_kmpl": 12.5, "Engine_CC": 2999, "Horsepower": 362, "KM_Driven": 3500},
        {"Car_ID": "A16", "Brand": "Audi", "Model": "Q7", "Body_Type": "SUV", "Fuel_Type": "Petrol", "Transmission": "Automatic", "Year": 2024, "Price_INR": 6450000, "Mileage_kmpl": 11.2, "Engine_CC": 2995, "Horsepower": 340, "KM_Driven": 6000},
        {"Car_ID": "A17", "Brand": "Tata", "Model": "Altroz", "Body_Type": "Hatchback", "Fuel_Type": "Petrol", "Transmission": "Manual", "Year": 2022, "Price_INR": 850000, "Mileage_kmpl": 19.3, "Engine_CC": 1199, "Horsepower": 86, "KM_Driven": 22000},
        {"Car_ID": "A18", "Brand": "Kia", "Model": "EV6", "Body_Type": "SUV", "Fuel_Type": "Electric", "Transmission": "Automatic", "Year": 2024, "Price_INR": 4400000, "Mileage_kmpl": 31.0, "Engine_CC": 0, "Horsepower": 320, "KM_Driven": 4500},
        {"Car_ID": "A19", "Brand": "Mahindra", "Model": "Thar", "Body_Type": "SUV", "Fuel_Type": "Diesel", "Transmission": "Manual", "Year": 2023, "Price_INR": 1680000, "Mileage_kmpl": 15.2, "Engine_CC": 2184, "Horsepower": 130, "KM_Driven": 14000},
        {"Car_ID": "A20", "Brand": "Toyota", "Model": "Camry", "Body_Type": "Sedan", "Fuel_Type": "Hybrid", "Transmission": "Automatic", "Year": 2022, "Price_INR": 3150000, "Mileage_kmpl": 22.0, "Engine_CC": 2487, "Horsepower": 208, "KM_Driven": np.nan},
        {"Car_ID": "A13", "Brand": "Hyundai", "Model": "i20", "Body_Type": "Hatchback", "Fuel_Type": "Petrol", "Transmission": "Manual", "Year": 2021, "Price_INR": 980000, "Mileage_kmpl": 20.2, "Engine_CC": 1197, "Horsepower": 83, "KM_Driven": 31000},
    ]
    return pd.DataFrame(data)

raw_df = load_auto_data()
clean_df = raw_df.drop_duplicates().copy()
clean_df["KM_Driven"] = clean_df["KM_Driven"].fillna(clean_df["KM_Driven"].median())
clean_df["Vehicle_Age"] = 2025 - clean_df["Year"]
clean_df["Price_Category"] = pd.cut(
    clean_df["Price_INR"],
    bins=[0, 1500000, 3500000, 10000000],
    labels=["Budget", "Mid-Range", "Premium"],
)

st.sidebar.title("🚗 SMART AUTO ANALYTICS")
st.sidebar.caption("Intelligent Automobile Data Science & BI")

page = st.sidebar.radio(
    "Navigation",
    [
        "Dashboard Overview",
        "Car Market Analysis",
        "Data Management",
        "Data Preprocessing",
        "Statistical Analytics",
        "Feature Engineering",
        "Car Price Prediction",
        "Car Classification",
        "Car Clustering",
        "Model Evaluation",
        "Car Recommendation",
        "Advanced Visualization",
        "Data Ethics",
        "Business Insights",
    ],
)

if page == "Dashboard Overview":
    st.markdown(
        """
        <div class="hero-box">
            <h1 style="margin:0; font-size:2rem;">SMART AUTO ANALYTICS</h1>
            <p style="margin:6px 0 0; color:#38bdf8; font-weight:600;">Intelligent Automobile Data Science &amp; Market Insights (Python + Scikit-learn + Plotly)</p>
        </div>
        """,
        unsafe_allow_html=True,
    )
    c1, c2, c3, c4, c5, c6 = st.columns(6)
    c1.metric("Total Cars", len(clean_df))
    c2.metric("Total Brands", clean_df["Brand"].nunique())
    c3.metric("Avg Car Price", format_inr(clean_df["Price_INR"].mean()))
    c4.metric("Highest Price", format_inr(clean_df["Price_INR"].max()))
    c5.metric("Avg Mileage", f"{clean_df['Mileage_kmpl'].mean():.1f} km/l")
    c6.metric("Avg Engine CC", f"{int(clean_df[clean_df['Engine_CC']>0]['Engine_CC'].mean())} cc")

    col1, col2 = st.columns(2)
    with col1:
        brand_price = clean_df.groupby("Brand", as_index=False)["Price_INR"].mean()
        st.plotly_chart(px.bar(brand_price, x="Brand", y="Price_INR", title="Average Car Price by Brand (INR)", color_discrete_sequence=["#0f213d"]), use_container_width=True)
        st.plotly_chart(px.bar(clean_df.groupby("Brand", as_index=False)["Mileage_kmpl"].mean(), x="Brand", y="Mileage_kmpl", title="Average Mileage by Brand (km/l)", color_discrete_sequence=["#10b981"]), use_container_width=True)
    with col2:
        st.plotly_chart(px.pie(clean_df, names="Fuel_Type", title="Car Distribution by Fuel Type"), use_container_width=True)
        st.plotly_chart(px.histogram(clean_df, x="Price_INR", nbins=6, title="Car Price Distribution (INR)", color_discrete_sequence=["#2563eb"]), use_container_width=True)

elif page == "Car Market Analysis":
    st.title("Car Market Analysis")
    f1, f2, f3, f4, f5 = st.columns(5)
    brand = f1.selectbox("Brand", ["All"] + sorted(clean_df["Brand"].unique().tolist()))
    fuel = f2.selectbox("Fuel Type", ["All"] + sorted(clean_df["Fuel_Type"].unique().tolist()))
    trans = f3.selectbox("Transmission", ["All", "Automatic", "Manual"])
    body = f4.selectbox("Body Type", ["All"] + sorted(clean_df["Body_Type"].unique().tolist()))
    max_p = f5.slider("Max Price (INR)", 1000000, 7500000, 7500000, step=250000)

    fdf = clean_df.copy()
    if brand != "All": fdf = fdf[fdf["Brand"] == brand]
    if fuel != "All": fdf = fdf[fdf["Fuel_Type"] == fuel]
    if trans != "All": fdf = fdf[fdf["Transmission"] == trans]
    if body != "All": fdf = fdf[fdf["Body_Type"] == body]
    fdf = fdf[fdf["Price_INR"] <= max_p]

    if fdf.empty:
        st.warning("No vehicles match the selected filters.")
    else:
        c1, c2 = st.columns(2)
        c1.plotly_chart(px.bar(fdf.groupby("Fuel_Type", as_index=False)["Price_INR"].mean(), x="Fuel_Type", y="Price_INR", title="Average Price by Fuel Type (INR)"), use_container_width=True)
        c2.plotly_chart(px.bar(fdf.groupby("Fuel_Type", as_index=False)["Mileage_kmpl"].mean(), x="Fuel_Type", y="Mileage_kmpl", title="Average Mileage by Fuel Type (km/l)"), use_container_width=True)
        st.dataframe(fdf, use_container_width=True)

elif page == "Data Management":
    st.title("Data Management (Pandas DataFrame)")
    st.dataframe(clean_df, use_container_width=True)
    c1, c2 = st.columns(2)
    with c1:
        st.subheader("Detected Column Types")
        st.dataframe(pd.DataFrame({"Column": clean_df.columns, "Dtype": clean_df.dtypes.astype(str)}), use_container_width=True)
    with c2:
        grp = st.selectbox("Group By", ["Brand", "Fuel_Type", "Body_Type"])
        st.subheader(f"Average Price by {grp}")
        st.dataframe(clean_df.groupby(grp, as_index=False)["Price_INR"].mean().round(0), use_container_width=True)

elif page == "Data Preprocessing":
    st.title("Data Preprocessing (NumPy & Pandas)")
    c1, c2, c3 = st.columns(3)
    c1.metric("Raw Missing Values", int(raw_df.isna().sum().sum()))
    c2.metric("Raw Duplicate Rows", int(raw_df.duplicated().sum()))
    c3.metric("Clean Rows", len(clean_df))
    st.subheader("Min-Max Normalized Numerical Features [0, 1]")
    num_cols = ["Price_INR", "Mileage_kmpl", "Engine_CC", "Horsepower", "KM_Driven"]
    scaler = MinMaxScaler()
    norm_df = pd.DataFrame(scaler.fit_transform(clean_df[num_cols]), columns=num_cols).round(3)
    st.dataframe(norm_df.head(10), use_container_width=True)

elif page == "Statistical Analytics":
    st.title("Statistical Analytics")
    c1, c2, c3, c4, c5 = st.columns(5)
    c1.metric("Mean Price", format_inr(clean_df["Price_INR"].mean()))
    c2.metric("Median Price", format_inr(clean_df["Price_INR"].median()))
    c3.metric("Mode (Fuel)", clean_df["Fuel_Type"].mode()[0])
    c4.metric("Std Dev", format_inr(clean_df["Price_INR"].std()))
    c5.metric("Min – Max", f"{format_inr(clean_df['Price_INR'].min())} – {format_inr(clean_df['Price_INR'].max())}")

    col1, col2 = st.columns(2)
    col1.plotly_chart(px.histogram(clean_df, x="Price_INR", nbins=6, title="Price Frequency Distribution"), use_container_width=True)
    corr_cols = ["Price_INR", "Mileage_kmpl", "Engine_CC", "Horsepower", "Year", "KM_Driven"]
    corr = clean_df[corr_cols].corr().round(2)
    col2.plotly_chart(px.imshow(corr, text_auto=True, color_continuous_scale="RdBu_r", title="Correlation Heatmap"), use_container_width=True)

elif page == "Feature Engineering":
    st.title("Feature Engineering & Dimensionality Reduction")
    method = st.radio("Select Reduction Technique", ["PCA", "LDA", "t-SNE", "SVD"], horizontal=True)
    X = MinMaxScaler().fit_transform(clean_df[["Engine_CC", "Horsepower", "Mileage_kmpl", "Vehicle_Age", "KM_Driven"]])
    y = clean_df["Price_Category"].astype(str)
    if method == "PCA":
        comps = PCA(n_components=2).fit_transform(X)
    elif method == "LDA":
        comps = LDA(n_components=2).fit_transform(X, y)
    elif method == "t-SNE":
        comps = TSNE(n_components=2, perplexity=5, random_state=42).fit_transform(X)
    else:
        comps = TruncatedSVD(n_components=2, random_state=42).fit_transform(X)
    proj_df = pd.DataFrame({"Comp 1": comps[:, 0], "Comp 2": comps[:, 1], "Category": y, "Car": clean_df["Brand"] + " " + clean_df["Model"]})
    st.plotly_chart(px.scatter(proj_df, x="Comp 1", y="Comp 2", color="Category", hover_name="Car", title=f"2D {method} Projection"), use_container_width=True)

elif page == "Car Price Prediction":
    st.title("Car Price Prediction (Scikit-learn Regression)")
    model_choice = st.selectbox("Select Model", ["Multiple Linear Regression", "Ridge Regression", "Lasso Regression", "Simple Linear (HP)"])
    X = clean_df[["Year", "Horsepower", "Engine_CC", "Mileage_kmpl", "KM_Driven"]]
    y = clean_df["Price_INR"]
    if model_choice == "Simple Linear (HP)":
        model = LinearRegression().fit(clean_df[["Horsepower"]], y)
        preds = model.predict(clean_df[["Horsepower"]])
    elif model_choice == "Ridge Regression":
        model = Ridge(alpha=1.0).fit(X, y)
        preds = model.predict(X)
    elif model_choice == "Lasso Regression":
        model = Lasso(alpha=100.0).fit(X, y)
        preds = model.predict(X)
    else:
        model = LinearRegression().fit(X, y)
        preds = model.predict(X)

    c1, c2, c3, c4 = st.columns(4)
    yr = c1.number_input("Year", 2015, 2025, 2023)
    hp = c2.number_input("Horsepower", 60, 500, 160)
    eng = c3.number_input("Engine CC", 0, 5000, 1800)
    km = c4.number_input("KM Driven", 0, 150000, 15000)
    mil = st.slider("Mileage (km/l)", 8.0, 35.0, 20.0)

    if model_choice == "Simple Linear (HP)":
        est = model.predict([[hp]])[0]
    else:
        est = model.predict([[yr, hp, eng, mil, km]])[0]
    st.success(f"Estimated Price ({model_choice}): **{format_inr(max(700000, est))}** (R² = {r2_score(y, preds):.3f})")

    comp_df = pd.DataFrame({"Car": clean_df["Brand"] + " " + clean_df["Model"], "Actual": y, "Predicted": preds})
    st.plotly_chart(px.scatter(comp_df, x="Actual", y="Predicted", hover_name="Car", title="Actual vs Predicted Price (INR)"), use_container_width=True)

elif page == "Car Classification":
    st.title("Car Classification (Logistic Regression & Decision Tree)")
    algo = st.radio("Classifier", ["Decision Tree", "Logistic Regression"], horizontal=True)
    X = clean_df[["Year", "Horsepower", "Engine_CC", "Mileage_kmpl", "KM_Driven"]]
    y = clean_df["Price_Category"].astype(str)
    clf = DecisionTreeClassifier(max_depth=3, random_state=42) if algo == "Decision Tree" else LogisticRegression(max_iter=1000)
    clf.fit(X, y)
    preds = clf.predict(X)
    st.metric("Training Accuracy", f"{accuracy_score(y, preds)*100:.1f}%")
    res_df = clean_df[["Brand", "Model", "Fuel_Type", "Price_INR"]].copy()
    res_df["Predicted_Category"] = preds
    st.dataframe(res_df, use_container_width=True)

elif page == "Car Clustering":
    st.title("Car Clustering (K-Means & Hierarchical)")
    algo = st.radio("Clustering Algorithm", ["K-Means (K=4)", "Hierarchical Clustering"], horizontal=True)
    X = MinMaxScaler().fit_transform(clean_df[["Price_INR", "Mileage_kmpl", "Engine_CC", "Horsepower", "Vehicle_Age"]])
    model = KMeans(n_clusters=4, random_state=42, n_init=10) if algo == "K-Means (K=4)" else AgglomerativeClustering(n_clusters=4)
    clusters = model.fit_predict(X)
    cdf = clean_df.copy()
    cdf["Cluster"] = [f"Cluster {c+1}" for c in clusters]
    st.plotly_chart(px.scatter(cdf, x="Horsepower", y="Price_INR", color="Cluster", hover_name="Model", title=f"{algo} Vehicle Segmentation"), use_container_width=True)

elif page == "Model Evaluation":
    st.title("Model Evaluation (Scikit-learn Metrics)")
    X = clean_df[["Year", "Horsepower", "Engine_CC", "Mileage_kmpl", "KM_Driven"]]
    y_reg = clean_df["Price_INR"]
    X_tr, X_te, y_tr, y_te = train_test_split(X, y_reg, test_size=0.25, random_state=42)
    reg = LinearRegression().fit(X_tr, y_tr)
    preds = reg.predict(X_te)
    c1, c2, c3 = st.columns(3)
    c1.metric("Test MAE", format_inr(mean_absolute_error(y_te, preds)))
    c2.metric("Test RMSE", format_inr(np.sqrt(mean_squared_error(y_te, preds))))
    c3.metric("Test R²", f"{r2_score(y_te, preds):.3f}")

    y_clf = clean_df["Price_Category"].astype(str)
    Xc_tr, Xc_te, yc_tr, yc_te = train_test_split(X, y_clf, test_size=0.25, random_state=42)
    clf = DecisionTreeClassifier(max_depth=3, random_state=42).fit(Xc_tr, yc_tr)
    cp = clf.predict(Xc_te)
    st.subheader("Classification Metrics (Test Split)")
    m1, m2, m3, m4 = st.columns(4)
    m1.metric("Accuracy", f"{accuracy_score(yc_te, cp)*100:.1f}%")
    m2.metric("Precision", f"{precision_score(yc_te, cp, average='weighted', zero_division=0)*100:.1f}%")
    m3.metric("Recall", f"{recall_score(yc_te, cp, average='weighted', zero_division=0)*100:.1f}%")
    m4.metric("F1 Score", f"{f1_score(yc_te, cp, average='weighted', zero_division=0)*100:.1f}%")

elif page == "Car Recommendation":
    st.title("Car Recommendation System")
    budget = st.slider("Max Budget (INR)", 1000000, 7500000, 3500000, step=250000)
    fuel = st.selectbox("Preferred Fuel", ["Any", "Petrol", "Diesel", "Hybrid", "Electric"])
    rdf = clean_df[clean_df["Price_INR"] <= budget].copy()
    if fuel != "Any":
        rdf = rdf[rdf["Fuel_Type"] == fuel]
    st.dataframe(rdf.sort_values(by="Mileage_kmpl", ascending=False).head(5), use_container_width=True)

elif page == "Advanced Visualization":
    st.title("Advanced Visualization (Plotly 3D & Box Plots)")
    c1, c2 = st.columns(2)
    c1.plotly_chart(px.scatter_3d(clean_df, x="Horsepower", y="Mileage_kmpl", z="Price_INR", color="Fuel_Type", hover_name="Model", title="3D Scatter: HP × Mileage × Price"), use_container_width=True)
    c2.plotly_chart(px.box(clean_df, x="Fuel_Type", y="Price_INR", title="Price Distribution by Fuel Type"), use_container_width=True)

elif page == "Data Ethics":
    st.title("Data Ethics & Responsible Automobile AI")
    st.info("**The Five Cs of Data Ethics:** Consent • Clarity • Consistency • Control & Transparency • Consequences")
    st.write("Ensure telematics and pricing models never use biased PIN code or demographic proxies.")

elif page == "Business Insights":
    st.title("Business Insights")
    st.success(f"Top Brand: **{clean_df['Brand'].mode()[0]}** | Most Common Fuel: **{clean_df['Fuel_Type'].mode()[0]}** | Average Price: **{format_inr(clean_df['Price_INR'].mean())}**")
    st.write("Electric and Hybrid SUVs deliver the highest fuel efficiency while commanding strong resale value in the ₹15L–₹45L segment.")
