
# Yria Boutik

Yria Boutik is an online boutique for a local business in Cameroon that specializes in selling premium fashion items. This project is built using React, Next.js, Tailwind CSS, and Prisma.

## Features

- Browse and search for fashion products
- View detailed product information
- Secure admin panel with custom authentication
- Product and brand management
- Responsive design for all devices

## Technologies Used

- **React**: A JavaScript library for building user interfaces.
- **Next.js**: A React framework for building server-rendered applications.
- **Custom Authentication**: Secure admin authentication system.
- **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs.
- **Prisma**: A modern database toolkit for TypeScript and Node.js.

## Getting Started

To get started with the Yria Boutik project, follow these steps:

1. Clone the repository:

   ```bash
   git clone https://github.com/NouyuetchuiBrondon/yria-boutik.git
   ```

2. Install the dependencies:

   ```bash
   cd yria-boutik
   npm install
   ```

3. Set up the environment variables:

   Create a `.env.local` file in the root directory and add the following variables:

   ```bash
   DATABASE_URL = <your-database-url>
   EDGE_STORE_ACCESS_KEY = <your-edge-store-access-key>
   EDGE_STORE_SECRET_KEY = <your-edge-store-secret-key>
   ```


   Replace the placeholder values with your actual database URL and EdgeStore credentials.

4. Run the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

## Admin Access

To access the admin panel:

1. Navigate to `/admin/login`
2. Use the following default admin credentials (change them in production):
   - Username: `nouyeutchui`
   - Password: `brAndOn28` (recommended: change this to a secure password)

The admin panel allows you to manage products and brands in the boutique.

## Deployment to Vercel

1. Push your code to a GitHub repository
2. Connect your repository to Vercel
3. Set up the environment variables in Vercel dashboard
4. Deploy the application

The app is configured for Vercel deployment with the included `vercel.json` file.

## Contributing

Contributions are welcome! If you find any issues or have suggestions for improvement, please feel free to open an issue or submit a pull request.

## Maintainer

This project is maintained and developed by Nouyeutchui Brondon.

## License

This project is licensed under the [MIT License](LICENSE).
