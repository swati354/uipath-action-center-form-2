# UiPath Action Center Form

A modern loan application review form with seamless UiPath Action Center integration, built with React and Cloudflare Workers.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-action-center-form-2)

## Overview

This application provides a comprehensive loan application review interface that integrates directly with UiPath Action Center. It features a tabbed interface for reviewing application details, viewing applicant loan history from UiPath Data Fabric, and managing document attachments. The form supports real-time data synchronization with UiPath workflows and provides Accept/Reject actions for loan processing decisions.

## Key Features

- **UiPath Action Center Integration** - Seamless task management and data synchronization
- **Multi-Tab Interface** - Organized review process with dedicated sections for application details, applicant history, and attachments
- **Real-Time Data Sync** - Automatic form data updates with UiPath workflows
- **Data Fabric Integration** - Dynamic loan history retrieval from UiPath Data Fabric
- **Responsive Design** - Modern, mobile-friendly interface with smooth animations
- **Form Validation** - Required field validation with user-friendly feedback
- **Professional UI** - Clean, accessible design following modern web standards

## Technology Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with full IntelliSense support
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Shadcn/ui** - High-quality, accessible component library
- **Framer Motion** - Smooth animations and micro-interactions

### Backend
- **Cloudflare Workers** - Serverless edge computing platform
- **Hono** - Lightweight, fast web framework for Workers
- **Durable Objects** - Stateful serverless objects for data persistence

### UiPath Integration
- **UiPath SDK** - Official TypeScript SDK for UiPath platform integration
- **Action Center API** - Task management and workflow integration
- **Data Fabric API** - Enterprise data access and retrieval

## Prerequisites

- **Bun** - Fast JavaScript runtime and package manager
- **Cloudflare Account** - For deployment and Workers functionality
- **UiPath Cloud** - For Action Center and Data Fabric integration

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd uipath-action-center-form
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your UiPath configuration:
   ```env
   VITE_UIPATH_BASE_URL=https://your-uipath-instance.com
   VITE_UIPATH_ORG_NAME=your-organization
   VITE_UIPATH_TENANT_NAME=your-tenant
   VITE_UIPATH_ACCESS_TOKEN=your-access-token
   ```

4. **Start development server**
   ```bash
   bun run dev
   ```

The application will be available at `http://localhost:3000`

## Development

### Available Scripts

- `bun run dev` - Start development server with hot reload
- `bun run build` - Build production bundle
- `bun run preview` - Preview production build locally
- `bun run lint` - Run ESLint for code quality checks
- `bun run deploy` - Build and deploy to Cloudflare Workers

### Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Shadcn/ui components
│   ├── Form.tsx        # Main form component
│   └── utils.tsx       # Utility functions
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries
├── pages/              # Page components
└── uipath.ts          # UiPath SDK configuration

worker/
├── index.ts           # Worker entry point
├── userRoutes.ts      # API route definitions
└── durableObject.ts   # Durable Object implementation

shared/
├── types.ts           # Shared TypeScript types
└── mock-data.ts       # Development mock data
```

### UiPath Integration

The application integrates with UiPath through several key components:

1. **Action Center Tasks** - Receives task data and configuration from UiPath workflows
2. **Data Fabric** - Retrieves loan history and applicant information
3. **Task Completion** - Sends Accept/Reject decisions back to UiPath workflows

### Customization

#### Adding New Form Fields

1. Update the `FormData` interface in `src/components/Form.tsx`
2. Add the new field to the form UI
3. Update the UiPath schema in `action-schema.json`

#### Styling Modifications

The application uses Tailwind CSS with custom CSS variables defined in `src/index.css`. Modify these variables to match your brand colors and styling preferences.

## Deployment

### Cloudflare Workers

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-action-center-form-2)

#### Manual Deployment

1. **Install Wrangler CLI**
   ```bash
   bun add -g wrangler
   ```

2. **Authenticate with Cloudflare**
   ```bash
   wrangler login
   ```

3. **Deploy to Cloudflare Workers**
   ```bash
   bun run deploy
   ```

#### Environment Variables

Set production environment variables in Cloudflare Workers dashboard:

- `VITE_UIPATH_BASE_URL` - Your UiPath instance URL
- `VITE_UIPATH_ORG_NAME` - Organization name
- `VITE_UIPATH_TENANT_NAME` - Tenant name
- `VITE_UIPATH_ACCESS_TOKEN` - API access token

### Custom Domain (Optional)

Configure a custom domain in the Cloudflare Workers dashboard under the "Triggers" tab for your deployed worker.

## Usage

### In UiPath Studio

1. **Create Action Center Task** - Use the "Create Form Task" activity
2. **Configure Schema** - Import the provided `action-schema.json`
3. **Set Form URL** - Point to your deployed Cloudflare Workers URL
4. **Handle Outcomes** - Process Accept/Reject responses in your workflow

### Form Workflow

1. **Review Tab** - Enter loan application details and risk assessment
2. **Applicant Tab** - View historical loan data from Data Fabric
3. **Attachments Tab** - Review supporting documents
4. **Decision** - Click Accept or Reject to complete the task

## API Reference

### Task Events

- `getTaskDetailsFromActionCenter()` - Receives initial task data
- `dataChanged(data)` - Syncs form changes with UiPath
- `completeTask(outcome, data)` - Submits final decision

### Data Fabric Integration

- Automatic loan history retrieval when viewing Applicant Details tab
- Configurable entity ID for different data sources
- Error handling for network and data issues

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:

- **UiPath Integration** - Consult UiPath documentation and community forums
- **Technical Issues** - Open an issue in this repository
- **Cloudflare Workers** - Check Cloudflare Workers documentation

## Acknowledgments

- Built with the UiPath TypeScript SDK
- Powered by Cloudflare Workers edge computing
- UI components from Shadcn/ui library
- Styling with Tailwind CSS framework