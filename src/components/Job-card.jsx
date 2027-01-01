
import { useUser } from '@clerk/react'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { MapPinIcon, Trash2Icon } from 'lucide-react'

function JobCard({
    job,
    isMyJob = false,
    savedInit = false,
    onJobSaved = () => {}
}) {
    const { user } = useUser()

    const description = job.description || ''
    const shortDescription = description.split('.')[0]

    return (
        <Card>
            <CardHeader className="flex">
                <CardTitle className="flex justify-between font-bold">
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

            <CardContent className="flex flex-col gap-4 flex-1">
                <div>
                    {job.company?.logo_url && (
                        <img
                            src={job.company.logo_url}
                            className="h-6"
                            alt={`${job.company.name || job.title} logo`}
                        />
                    )}

                    <div className="flex items-center gap-1">
                        <MapPinIcon size={15} />
                        {job.location}
                    </div>
                </div>

                <hr />

                {shortDescription}.
            </CardContent>
        </Card>
    )
}

export default JobCard
