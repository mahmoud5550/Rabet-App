import { useQuery } from '@tanstack/react-query'
import { getUserProfile } from '../../Services/ProfileServices/ProfileServices'
import SkeletonUi from './../SkeletonUi/SkeletonUi';
import ProfilePosts from './ProfilePosts';

export default function Profile() {

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["userProfile"],
        queryFn: getUserProfile,

        select: (data) => data?.user
    })


    if (isLoading) {
        return <SkeletonUi />
    }




    return <>



        <div className="  max-w-2xl mx-auto bg-white rounded-xl overflow-hidden  shadow  mb-6">

            {/* Cover */}
            <div className="h-32 bg-linear-to-r from-sky-300 to-sky-500"></div>

            {/* Avatar */}
            <div className="flex justify-center -mt-16">
                <img
                    src={data?.photo}
                    alt="profile"
                    className="w-32  rounded-full border-4 border-white object-cover"
                />
            </div>

            {/* Info */}
            <div className="text-center p-6">
                <h2 className="text-xl font-semibold text-gray-800">
                    {data?.name}
                </h2>

                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                    {data?.email}
                </p>

                {/* Stats */}
                <div className="flex justify-around mt-6 border-t pt-4">
                    <div className="text-center">
                        <span>Gender</span>
                        <p className="text-lg font-bold text-gray-800">{data?.gender}</p>
                    </div>
                    <div className="text-center">
                        <span>date of birth</span>
                        <p className="text-lg font-bold text-gray-800">{data?.dateOfBirth.split("T")[0]}</p>
                    </div>
                    <div className="text-center">
                        <span>date of Account created</span>
                        <p className="text-lg font-bold text-gray-800">{data?.createdAt.split("T")[0]}</p>
                    </div>
                </div>

                {/* Actions */}

            </div>
        </div>
        <ProfilePosts id={data?._id} />






    </>
}
