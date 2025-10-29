import {
  AppShell,
  AppShellHeader,
  AppShellNavbar,
  AppShellBody,
  AppShellSidebar,
  AppShellMain,
} from '@/src/components/AppShell'
import { Typography } from '@/src/components/Typography'
import { MainNav } from '@/src/components/navigation/MainNav'
import { UserMenu } from '@/src/components/navigation/UserMenu'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AppShell>
      <AppShellHeader fixed>
        <AppShellNavbar>
          <Typography variant="h5" className="font-bold">
            Event Manager
          </Typography>
          <UserMenu />
        </AppShellNavbar>
      </AppShellHeader>

      <AppShellBody>
        <AppShellSidebar width="md">
          <MainNav />
        </AppShellSidebar>

        <AppShellMain>{children}</AppShellMain>
      </AppShellBody>
    </AppShell>
  )
}
