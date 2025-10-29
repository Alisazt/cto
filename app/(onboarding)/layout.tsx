import { Typography } from '@/src/components/Typography'

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 text-center">
            <Typography variant="h4" className="mb-2">
              Welcome to Event Manager
            </Typography>
            <Typography variant="body2" color="muted">
              Let&apos;s get you set up in just a few steps
            </Typography>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
