
import { useState } from 'react'
import { useAuth, useUser } from '@clerk/react'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardFooter
} from '@/components/ui/card'
import { Heart, LoaderCircle, MapPinIcon, Trash2Icon } from 'lucide-react'
import companies from '@/data/companies.json'
import { Link } from 'react-router-dom'
import { Button } from "./ui/button";
import supabaseClient from '@/config/supabase'

function JobCard({
    job,
    isMyJob = false
}) {
    const { getToken, isLoaded, isSignedIn } = useAuth()
    const { user } = useUser()
    const [saved, setSaved] = useState(Boolean(job.saved_jobs?.length))
    const [loadingSavedJob, setLoadingSavedJob] = useState(false)
    const [saveError, setSaveError] = useState('')

    const description = job.description || ''
    const shortDescription = description.split('.')[0]
    const companyLogo = companies.find(
        ({ name }) =>
            name.toLowerCase() === job.company?.name?.trim().toLowerCase()
    )?.path

    const handleSaveJob = async () => {
        if (loadingSavedJob) return

        setLoadingSavedJob(true)
        setSaveError('')

        try {
            if (!isLoaded || !isSignedIn || !user?.id) {
                throw new Error('You must be signed in to save jobs.')
            }

            const accessToken = await getToken({ template: 'supabase' })
            if (!accessToken) {
                throw new Error('Unable to retrieve Supabase access token.')
            }

            const supabase = supabaseClient(accessToken)
            if (saved) {
                const { data, error } = await supabase
                    .from('saved_jobs')
                    .delete()
                    .eq('job_id', job.id)
                    .eq('user_id', user.id)
                    .select('id')

                if (error) throw error
                if (!data?.length) {
                    throw new Error('Unable to remove this job from saved jobs.')
                }
            } else {
                const { error } = await supabase
                    .from('saved_jobs')
                    .insert({ job_id: job.id, user_id: user.id })

                if (error) throw error
            }

            setSaved(!saved)
        } catch (error) {
            const message =
                typeof error === 'object' &&
                error !== null &&
                'message' in error &&
                typeof error.message === 'string'
                    ? error.message
                    : String(error)
            setSaveError(message)
        } finally {
            setLoadingSavedJob(false)
        }
    }

    return (
        <Card className="h-full min-h-[300px] border border-white/10 bg-card/80 shadow-lg backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
            <CardHeader className="flex">
                <CardTitle className="flex items-start justify-between gap-3 text-lg font-bold leading-snug">
                    {job.title}

                    {isMyJob && (
                        <Trash2Icon
                            fill="red"
                            size={18}
                            className="text-red-300 cursor-pointer"
                        />
                    )}
                </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-4">
                <div className="flex flex-col gap-3">
                    {companyLogo && (
                        <img
                            src={companyLogo}
                            className="h-8 max-w-32 object-contain"
                            alt={`${job.company.name || job.title} logo`}
                        />
                    )}

                    <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-muted/50 px-3 py-1.5 text-sm text-muted-foreground">
                        <MapPinIcon size={15} />
                        {job.location}
                    </div>
                </div>

                <hr className="border-white/10" />

                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {shortDescription}.
                </p>
            </CardContent>
            <CardFooter className="mt-auto flex gap-2">
        <Link to={`/job/${job.id}`} className="flex-1">
          <Button variant="secondary" className="w-full rounded-xl">
            More Details
          </Button>
        </Link>
        {!isMyJob && (
          <Button
            variant="outline"
            className="size-10 shrink-0 rounded-xl"
            onClick={handleSaveJob}
            disabled={loadingSavedJob}
            aria-label={saved ? 'Remove saved job' : 'Save job'}
            aria-pressed={saved}
            aria-busy={loadingSavedJob}
          >
            {loadingSavedJob ? (
              <LoaderCircle size={20} className="animate-spin" />
            ) : saved ? (
              <Heart size={20} fill="red" stroke="red" />
            ) : (
              <Heart size={20} />
            )}
          </Button>
        )}
      </CardFooter>
      {saveError && (
        <p className="px-6 pb-4 text-sm text-red-500" role="alert">
          {saveError}
        </p>
      )}

        </Card>
    )
}

export default JobCard
