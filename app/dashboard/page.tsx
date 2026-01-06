import PageHeader from "@/components/dashboard/page-header"
import { Sparkles } from "lucide-react"
import {RssFeedManager} from "@/components/dashboard/rss-feed-manager"
import { NewsletterGenerator } from "@/components/dashboard/newsletter-generator"
const Dashboard = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 dark:from-black dark:to-gray-50">
      <div className="container mx-auto py-12 px-6 lg:px-8 space-y-12">
        <PageHeader title="Dashboard" icon={Sparkles} description="Manage your RSS feeds and generated AI-powered newsletter"/>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <RssFeedManager/>
          </div>
          <div>
            <NewsletterGenerator/>
          </div>
        </div>  
      </div>
    </div>
  )
}

export default Dashboard