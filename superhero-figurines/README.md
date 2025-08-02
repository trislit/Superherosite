# SuperHero Figurines - 3D Print Shop

Transform your photo into a custom 3D printed superhero figurine with AI-powered photo-to-3D conversion and realistic rendering.

## 🚀 Features

### ✅ **Currently Working**
- **Photo Upload & Processing** - Drag & drop interface with validation
- **Real-time 3D Preview** - Interactive Three.js rendering with realistic materials
- **Character Customization** - Multiple templates, poses, materials, and colors
- **Dynamic Pricing** - Live price calculation with material/size options
- **Complete UI/UX** - 14 fully functional pages with professional design
- **Responsive Design** - Mobile-first approach for all devices

### 🔄 **Photo-Realistic 3D Rendering** 
Our upgraded 3D rendering system now includes:
- **PBR Materials** - Physically Based Rendering with metalness, roughness, clearcoat
- **Advanced Lighting** - Multiple light sources with shadows and environment mapping
- **Real Character Poses** - Dynamic arm/leg positioning based on selected pose
- **Material Simulation** - Different visual properties for PLA, Resin, and Premium finishes
- **Interactive Controls** - Auto-rotation, zoom, and camera constraints

### 🤖 **AI Integration Ready**
The system is prepared for real AI services:
- **Modular AI Service** - Easy integration with multiple providers
- **Mock Development Mode** - Realistic simulation for development
- **Error Handling** - Comprehensive error states and retry mechanisms
- **Job Tracking** - Support for async processing with status checks

## 🛠 Tech Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **3D Rendering**: React Three Fiber, Three.js, React Three Drei
- **Authentication**: Supabase
- **Payments**: Stripe with product variants
- **AI Services**: Ready for 3D AI Studio, Instant3D, Kiri Engine, or custom solutions
- **File Storage**: Vercel Blob / AWS S3
- **Email**: Resend
- **Database**: PostgreSQL (Supabase)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- A code editor (VS Code recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd superhero-figurines
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create `.env.local` with your API keys:
   ```bash
   # Database Configuration (Supabase)
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here

   # File Storage (Vercel Blob)
   BLOB_READ_WRITE_TOKEN=your_vercel_blob_token_here

   # Payment Processing (Stripe)
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
   STRIPE_SECRET_KEY=your_stripe_secret_key_here
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret_here

   # AI Photo-to-3D Service
   AI_3D_API_KEY=your_3d_ai_studio_api_key_here
   AI_3D_API_URL=https://api.3dstudio.ai/v1

   # Email Service (Resend)
   RESEND_API_KEY=your_resend_api_key_here

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ADMIN_EMAIL=admin@yourdomain.com
   ```

4. **Database Schema Setup**
   Run the SQL commands in Supabase to create the required tables:
   ```sql
   -- Users table (extends Supabase auth.users)
   create table users (
     id uuid references auth.users on delete cascade,
     email text unique not null,
     full_name text,
     created_at timestamp with time zone default timezone('utc'::text, now()),
     primary key (id)
   );

   -- Character templates table
   create table character_templates (
     id uuid default gen_random_uuid() primary key,
     name text not null,
     category text not null,
     model_url text not null,
     preview_image text not null,
     base_price integer not null,
     available_poses jsonb not null default '[]'::jsonb,
     created_at timestamp with time zone default timezone('utc'::text, now())
   );

   -- Orders table
   create table orders (
     id uuid default gen_random_uuid() primary key,
     user_id uuid references users(id) on delete cascade,
     template_id uuid references character_templates(id),
     photo_url text not null,
     generated_head_url text,
     customizations jsonb not null default '{}'::jsonb,
     total_amount integer not null,
     status text not null default 'pending',
     stripe_payment_intent_id text,
     created_at timestamp with time zone default timezone('utc'::text, now())
   );
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 3D Model Integration

### Adding Real Character Models
Replace the placeholder geometry with actual GLTF models:

1. **Create character models** in Blender, Maya, or other 3D software
2. **Export as GLTF/GLB** files optimized for web
3. **Place in public/models/characters/** directory
4. **Update ModelViewer** to load real models:

```typescript
// In CharacterModel component
const { scene } = useGLTF(`/models/characters/${characterModel}-${pose}.glb`)
return <primitive object={scene} scale={0.8} />
```

### Recommended 3D Model Specs
- **File Format**: GLTF 2.0 (.glb preferred for single file)
- **Polygon Count**: 5,000-15,000 triangles for web optimization
- **Texture Resolution**: 1024x1024 or 2048x2048 max
- **Materials**: PBR materials with metallic/roughness workflow
- **Animation**: Use bones/armature for pose variations

## 🤖 AI Service Integration

### Supported AI Providers

#### 1. **3D AI Studio** (Recommended)
```typescript
// Already configured in ai-service.ts
const result = await ai3dService.generateHeadModel({
  photoUrl: uploadedPhotoUrl,
  quality: 'high',
  modelType: 'head',
  outputFormat: 'glb'
})
```

#### 2. **Instant3D**
```typescript
import { generateWithInstant3D } from '@/lib/ai-service'
const result = await generateWithInstant3D(photoUrl)
```

#### 3. **Kiri Engine**
```typescript
import { generateWithKiriEngine } from '@/lib/ai-service'
const result = await generateWithKiriEngine(photoUrl)
```

#### 4. **Custom Self-Hosted Solutions**
- **Meshroom/AliceVision** - Open source photogrammetry
- **Polycam** - Professional reconstruction
- **Custom ML Models** - Train your own with PyTorch/TensorFlow

### Environment Variables for AI Services
```bash
# For 3D AI Studio
AI_3D_API_KEY=your_key_here
AI_3D_API_URL=https://api.3dstudio.ai/v1

# For Instant3D
INSTANT3D_API_KEY=your_key_here

# For Kiri Engine
KIRI_API_KEY=your_key_here
```

## 📦 Deployment

### Vercel (Recommended)
1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - automatic builds on push to main

### Database Setup
1. **Create Supabase project** at [supabase.com](https://supabase.com)
2. **Run database migrations** from the SQL editor
3. **Configure Row Level Security** policies as needed

### File Storage
1. **Enable Vercel Blob** in your Vercel project
2. **Or configure AWS S3** for production file storage

### Payment Setup
1. **Create Stripe account** and get API keys
2. **Set up webhooks** for payment confirmation
3. **Configure products** in Stripe dashboard

## 🎯 Development Roadmap

### Phase 1: Core Platform ✅
- [x] Photo upload and validation
- [x] 3D model viewer with realistic rendering
- [x] Character customization interface
- [x] Pricing system
- [x] All navigation pages

### Phase 2: AI Integration 🔄
- [ ] Integrate real AI photo-to-3D service
- [ ] Implement job queue for processing
- [ ] Add progress tracking UI
- [ ] Error handling and retry logic

### Phase 3: Commerce 📋
- [ ] Stripe payment integration
- [ ] User authentication (Supabase)
- [ ] Order management system
- [ ] Email notifications

### Phase 4: Production 🚀
- [ ] Real 3D character models (5-10 templates)
- [ ] Print preparation automation
- [ ] Admin dashboard for order management
- [ ] Analytics and customer insights

## 🔧 Technical Details

### 3D Rendering Pipeline
1. **Photo Upload** → User selects photo via drag & drop
2. **AI Processing** → External service converts photo to 3D head model
3. **Model Loading** → GLTF head model loaded into Three.js scene
4. **Character Assembly** → Head combined with selected body template
5. **Real-time Preview** → Interactive 3D preview with materials/lighting
6. **Customization** → User adjusts poses, colors, materials, sizes
7. **Final Render** → Generate production-ready STL for 3D printing

### Performance Optimizations
- **Progressive Loading** - Load base models first, stream details
- **LOD (Level of Detail)** - Multiple model resolutions based on viewport
- **Texture Compression** - Optimized formats for fast loading
- **Instancing** - Reuse geometries for similar characters
- **Frustum Culling** - Only render visible elements

### File Structure
```
src/
├── app/                    # Next.js 14 App Router pages
├── components/
│   ├── 3d/                # Three.js components
│   ├── ui/                # Reusable UI components
│   └── upload/            # File upload components
├── lib/
│   ├── ai-service.ts      # AI provider integrations
│   ├── stripe.ts          # Payment processing
│   ├── supabase.ts        # Database client
│   └── utils.ts           # Utility functions
├── types/                 # TypeScript type definitions
public/
├── models/
│   ├── characters/        # Character body templates
│   └── heads/            # Generated head models
└── images/               # Static assets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Questions**: Use GitHub Discussions for questions

---

**Ready to transform photos into superhero figurines!** 🦸‍♂️✨
