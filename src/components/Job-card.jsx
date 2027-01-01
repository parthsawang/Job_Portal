
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { MapPinIcon, Trash2Icon } from 'lucide-react'
import companies from '@/data/companies.json'

function JobCard({
    job,
    isMyJob = false
}) {
    const description = job.description || ''
    const shortDescription = description.split('.')[0]
    const companyLogo = companies.find(
        ({ name }) =>
            name.toLowerCase() === job.company?.name?.trim().toLowerCase()
    )?.path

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
                    {companyLogo && (
                        <img
                            src={companyLogo}
                            className="h-8 max-w-32 object-contain"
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
