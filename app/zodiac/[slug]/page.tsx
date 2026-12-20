import { sign } from '@/data/zodiac'
import "./global.css"

type ZodiacPageProps = {
    params: Promise<{slug:string}>;
};

export const dynamic = 'force-dynamic';

export default async function Zodiac({params} : ZodiacPageProps){
    const {slug} = await params;
    const decodedSlug = decodeURIComponent(slug).toLowerCase();

    const item = sign.find(
        (entry) =>
            entry.day.toLowerCase() ===decodedSlug ||
        String(entry.id) === decodedSlug
    );

    if(!item){
        return <div>Not Found</div>;
    }

    return(
        <div>
            <img src={`/${item.image}`} className="zodiac-image"/>
            <h1>{item.alt}</h1>
            <p>Day of Birth : {item.dayOfBirth}</p>
            <p>Planet : {item.planet}</p>
            <p>Direction : {item.direction}</p>
            <p>Element : {item.element}</p>
            <p>Personal Trait : {item.personalTrait}</p>
            <p>Strengths : {item.strengths}</p>
            <p>Challenges : {item.challenges}</p>
            <p>Career And Wealth : {item.careerAndWealth}</p>
            <p>Love And Relationship : {item.loveAndRelationship}</p>
            <p>Best Matches : {item.bestMatches}</p>
        </div>
    )
}