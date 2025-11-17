# X Analytics - Twitter Data Comparison Dashboard

Platform analytics untuk membandingkan performa data Twitter (X) antara dua brand dengan visualisasi komprehensif.

## Struktur Folder

\`\`\`
x-analytics/
├── app/                    # Frontend Next.js App Router
│   ├── page.tsx           # Landing page
│   ├── load-data/         # Halaman upload data
│   │   └── page.tsx
│   ├── dashboard/         # Halaman comparison dashboard
│   │   └── page.tsx
│   ├── models/            # Halaman model management (NEW)
│   │   └── page.tsx
│   ├── layout.tsx         # Root layout dengan navbar
│   └── globals.css        # Global styles
├── components/            # Komponen React
│   ├── navbar.tsx         # Navigation bar
│   ├── dashboard.tsx      # Main dashboard dengan tabs
│   ├── data-upload.tsx    # Upload interface
│   ├── model-manager.tsx  # Model management UI (NEW)
│   ├── charts/            # Komponen chart (engagement, sentiment, dll)
│   └── ui/                # shadcn/ui components
├── lib/                   # Utility functions
│   ├── advanced-analytics.ts  # Analytics processing
│   ├── topic-modelling.ts     # Topic modeling (LDA)
│   ├── model-storage.ts       # Model save/load (NEW)
│   └── types.ts              # TypeScript interfaces
└── public/               # Static assets
\`\`\`

## Fitur

### Frontend
- **Landing Page**: Hero section dengan gradient text "Unlock X Insights That Matter", engagement metrics card (+348%), dan 6 feature cards
- **Navigation**: Navbar persisten dengan menu Home, Load Data, Comparison Dashboard, dan Models - user bisa berpindah halaman kapan saja
- **Data Upload**: Interface untuk upload 2 dataset CSV (Disney & Netflix) dengan preview
- **Comparison Dashboard**: 6 tabs analisis lengkap:
  - **Comparison**: Perbandingan metrics utama (followers, tweets, engagement, sentiment)
  - **Engagement**: Followers growth dan tweet engagement charts
  - **Sentiment**: Analisis sentimen dengan pie charts dan contoh tweets
  - **Hashtags**: Performa top hashtags dengan bar charts
  - **Topics**: Topic modeling dengan bar charts dan radar charts
  - **Trends**: Trend analysis time series dengan daily distribution

### 🆕 Model Management (PKL Export)
- **Auto-Save Models**: Topic dan sentiment models disimpan otomatis setelah processing data
- **Download PKL Files**: Export models dalam format .pkl untuk backend integration
- **Model Info**: Lihat timestamp, jumlah dokumen, dan metadata model
- **Export All**: Download semua models sekaligus dalam satu file JSON
- **Backend Integration**: Load models di Python/FastAPI untuk konsistensi prediksi

### Backend (Optional - FastAPI)
Backend FastAPI terpisah dapat diimplementasikan untuk:
- Upload dan processing CSV
- Sentiment analysis
- Topic modeling  
- Data aggregation
- Load pre-trained models (.pkl files)

Saat ini aplikasi menggunakan client-side processing dengan option export models untuk backend.

## Cara Menjalankan Web

### Menjalankan Frontend (Next.js)

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Jalankan development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Buka browser**:
   \`\`\`
   http://localhost:3000
   \`\`\`
   Anda akan melihat landing page dengan hero section dan feature cards.

4. **Build untuk production** (optional):
   \`\`\`bash
   npm run build
   npm start
   \`\`\`

### Cara Menggunakan Aplikasi

1. **Landing Page** (`http://localhost:3000`):
   - Halaman pertama yang muncul
   - Lihat overview produk, features, dan engagement metrics
   - Klik tombol "Explore Dashboard" atau "Get Started Now" untuk mulai
   - Gunakan navbar di atas untuk navigasi

2. **Load Data** (via navbar atau klik "Load Your Data"):
   - Upload file CSV untuk Disney dan Netflix
   - Atau klik tombol "Load Sample Data" untuk demo dengan data contoh
   - Setelah kedua dataset berhasil di-load, otomatis redirect ke dashboard
   - Data disimpan di sessionStorage
   - **Models disimpan otomatis** setelah processing selesai

3. **Comparison Dashboard** (via navbar atau setelah upload data):
   - Lihat 6 tabs analisis lengkap dengan berbagai visualisasi
   - Klik tab untuk berpindah antara Comparison, Engagement, Sentiment, Hashtags, Topics, dan Trends
   - Gunakan navbar untuk kembali ke Home atau Load Data kapan saja

4. **Models** (via navbar - menu baru):
   - Lihat status models yang sudah disimpan (Topic Model & Sentiment Model)
   - Download individual model (.pkl files) untuk backend
   - Export semua models sekaligus
   - Clear models jika ingin reset
   - Ikuti Backend Integration Guide untuk load models di Python

### Navigasi Antar Halaman

Gunakan **navbar** di bagian atas untuk berpindah halaman:
- **Home**: Kembali ke landing page
- **Load Data**: Upload atau load data baru
- **Comparison Dashboard**: Lihat dashboard analytics (perlu data terlebih dahulu)
- **Models**: Download dan manage trained models

## 🤖 Model Management & Backend Integration

### Menyimpan Models

Models disimpan **otomatis** ke localStorage setelah processing data:
- **topic_model.pkl** - Trained topic modeling dengan LDA algorithm
- **sentiment_model.pkl** - Sentiment classification model dengan hasil analysis

### Download & Export

1. Buka halaman **Models** dari navbar
2. Lihat status kedua models (Topic Model dan Sentiment Model)
3. Klik **Download** untuk download individual model
4. Atau klik **Export All Models** untuk download semua models sekaligus dalam format JSON

### Backend Integration dengan Python/FastAPI

Setelah download models, load di backend Python/FastAPI:

\`\`\`python
import json

# Load topic model
with open('topic_model.pkl', 'r') as f:
    topic_model = json.load(f)
    topics = topic_model['topics']
    total_docs = topic_model['totalDocuments']
    timestamp = topic_model['timestamp']
    
# Load sentiment model
with open('sentiment_model.pkl', 'r') as f:
    sentiment_model = json.load(f)
    sentiment_data = sentiment_model['sentimentData']
    total_tweets = sentiment_model['totalTweets']

# Use topics for prediction/classification
for topic in topics:
    print(f"Topic: {topic['label']}")
    print(f"Keywords: {', '.join(topic['keywords'])}")
    print(f"Weight: {topic['weight']}")
    print(f"Tweet Count: {topic['tweetCount']}")
\`\`\`

### Model Structure

**Topic Model (.pkl)**:
\`\`\`json
{
  "topics": [
    {
      "id": "topic-0",
      "label": "Streaming Content",
      "keywords": ["stream", "watch", "episode"],
      "weight": 0.95,
      "tweetCount": 145
    }
  ],
  "timestamp": 1234567890,
  "totalDocuments": 500,
  "modelVersion": "1.0.0"
}
\`\`\`

**Sentiment Model (.pkl)**:
\`\`\`json
{
  "sentimentData": {
    "positive": 65,
    "neutral": 25,
    "negative": 10,
    "positiveExamples": [...],
    "neutralExamples": [...],
    "negativeExamples": [...]
  },
  "timestamp": 1234567890,
  "totalTweets": 500,
  "modelVersion": "1.0.0"
}
\`\`\`

## Tech Stack

- **Framework**: Next.js 15 dengan App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **UI Components**: shadcn/ui (Button, Card, Tabs, dll)
- **Icons**: Lucide React
- **State Management**: React hooks + sessionStorage + localStorage (untuk models)
- **ML Features**: TF-IDF topic modeling, lexicon-based sentiment analysis

## Format Data CSV

Aplikasi mengharapkan CSV dengan format kolom berikut:
- `date`: Tanggal tweet
- `tweet`: Konten tweet
- `likes`: Jumlah likes
- `retweets`: Jumlah retweets
- `replies`: Jumlah replies
- `engagement`: Engagement rate (optional, akan dihitung jika tidak ada)

## Troubleshooting

- **Dashboard kosong**: Pastikan Anda sudah load data di halaman Load Data terlebih dahulu
- **Data hilang setelah refresh**: Data disimpan di sessionStorage, akan hilang jika tab/browser ditutup
- **Models tidak tersimpan**: Models disimpan di localStorage, pastikan browser mengizinkan localStorage
- **Chart tidak muncul**: Pastikan data CSV memiliki format yang benar

## Development Notes

- Aplikasi berjalan sepenuhnya di client-side (browser)
- Models disimpan di localStorage dan dapat di-export untuk backend
- Topic modeling menggunakan TF-IDF algorithm
- Sentiment analysis menggunakan lexicon-based approach
- Data sample tersedia untuk testing tanpa upload file
- Struktur folder mengikuti best practices Next.js 15

---

Dikembangkan dengan v0.app
