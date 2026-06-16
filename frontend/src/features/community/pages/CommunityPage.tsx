import DashboardNav from '../../dashboard/components/DashboardNav'
import { SidebarContext, useSidebarState, useSidebar } from '../../../shared/hooks/useSidebar'
import useAuthStore from '../../auth/store/authStore'
import { useFeed } from '../hooks/useCommunity'
import PostComposer from '../components/PostComposer'
import PostCard from '../components/PostCard'

function CommunityContent() {
  const { collapsed } = useSidebar()
  const profile = useAuthStore((s) => s.profile)
  const country = profile?.homeCountry || ''

  const { data: posts = [], isLoading, isError } = useFeed(country)

  return (
    <div
      className="min-h-screen bg-surface transition-all duration-200"
      style={{ paddingLeft: collapsed ? '64px' : '220px' }}
    >
      <div className="mx-auto max-w-2xl px-6 py-10">
        <p className="section-label">Community</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">
          {country ? `${country} students` : 'Community'}
        </h1>
        <p className="mt-2 text-base text-ink-muted">
          A space to share and support each other — anonymously.
        </p>

        {!country && (
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
            Set your home country in your profile to join your community group.
          </div>
        )}

        {country && (
          <>
            <div className="mt-6">
              <PostComposer country={country} />
            </div>

            {isLoading && (
              <div className="mt-16 flex justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              </div>
            )}

            {!isLoading && isError && (
              <p className="mt-10 text-center text-sm text-red-500">
                Could not load the feed. Please try again.
              </p>
            )}

            {!isLoading && !isError && posts.length === 0 && (
              <div className="mt-16 flex flex-col items-center gap-3 text-center">
                <p className="text-3xl">💬</p>
                <p className="font-semibold text-ink">No posts yet</p>
                <p className="text-sm text-ink-muted">Be the first to start a conversation.</p>
              </div>
            )}

            {!isLoading && posts.length > 0 && (
              <div className="mt-6 space-y-4">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function CommunityPage() {
  const sidebarState = useSidebarState()

  return (
    <SidebarContext.Provider value={sidebarState}>
      <DashboardNav />
      <CommunityContent />
    </SidebarContext.Provider>
  )
}

export default CommunityPage
