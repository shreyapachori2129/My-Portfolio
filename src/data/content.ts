// ALL COPY LIVES HERE — edit freely.
export const EMAIL='pachorishreya2129@gmail.com'
export const PHONE='8815064861'
export const WHATSAPP_URL='https://wa.me/918815064861'
export const LINKS={instagram:'https://instagram.com/mainkavinhi',linkedin:'https://www.linkedin.com/in/shreya-pachori21/'}
export const FORM_ENDPOINT='https://formspree.io/f/YOUR_ID'
export const roles=['Creative Strategist','Hook Writer','Brand Storyteller','Campaign Builder']
export const about=[
"I'm a brand marketer and content strategist with 2+ years of experience turning emotion into content people save, share and comment on. I own the whole loop — ideation, scripting, publishing, partnerships and performance review.",
"I grew a Hindi/Urdu storytelling and poetry page from 0 to 2,000 followers in two months, with 10 viral reels in 45 days and 1.5M+ average monthly views. I write hooks that stop the scroll, and I back every creative call with reach, retention and engagement data.",
"Outside of content, I lead: I've run a team of 10 interns at a DRDO psychology lab, managed brand sponsorships, and helped run events for 450+ participants. Currently pursuing B.Tech in AI, Automation, Robotics & Mechatronics at Jabalpur Engineering College."]
export const stats=[{n:2000,s:'',l:'followers in 2 months'},{n:10,s:'',l:'viral reels in 45 days'},{n:95,s:'K+',l:'LinkedIn impressions in 7 days'},{n:450,s:'+',l:'event participants'}]
import type { LinkedInSlide } from '../components/LinkedInShowcase'
export type Project={id:string;title:string;brief:string;role:string;tools:string;result:string;metric:number;metricSuffix:string;metricLabel:string;story?:string[];reels?:{src:string;alt:string}[];gallery?:{src:string;alt:string;caption:string}[];linkedinSlides?:LinkedInSlide[]}
export const projects:Project[]=[
{id:'kavi',title:'Main Kavi Nahi',brief:'Instagram brand concept for Hindi/Urdu storytelling and poetry.',role:'Scripting, content calendar, hooks, analytics-led iteration, repeatable series',tools:'Instagram, Canva, Excel, ChatGPT',result:'0 → 2,000 followers in 2 months · 10 viral reels in 45 days · 1.5M+ avg monthly views',metric:2000,metricSuffix:'',metricLabel:'followers in 2 months',reels:[
{src:'reels/reel-1.jpg',alt:'Reel insights for Overthink — 1,424,475 views'},
{src:'reels/reel-2.jpg',alt:'Reel insights for If — 714,073 views'},
{src:'reels/reel-3.jpg',alt:'Reel insights for poetry reel — 216,254 views'},
{src:'reels/reel-4.jpg',alt:'Reel insights for monochrome poetry reel — 625,676 views'}]},
{id:'linkedin',title:'LinkedIn Creative Strategy',brief:'Brand-marketing posts and ad concepts built for the feed.',role:'Concepting, copywriting, posting strategy',tools:'LinkedIn, Canva, Claude',result:'First post ~40K views; billboard-style ad concept with push-notification ideas ~50K — each in under 10 hours',metric:95,metricSuffix:'K+',metricLabel:'impressions in 7 days',linkedinSlides:[
{src:'linkedin/li-01.jpg',title:'H.I.M. Lock-Screen Push Notification Ad',metric:'52,063 views',tag:'Ad Concept · Copy',caption:'Hinglish lock-screen push notification concept for H.I.M. — witty hook designed to stop the scroll.',group:'push'},
{src:'linkedin/li-04.jpg',title:'Push-Notification Post Discovery',metric:'100% Out-of-Network',tag:'LinkedIn Analytics',caption:'52,063 impressions & 35,498 members reached with 100% out-of-network organic discovery.',group:'push'},
{src:'linkedin/li-02.jpg',title:'H.I.M. × Be10x Creative Billboard',metric:'38,839 views',tag:'Billboard Concept',caption:'"Why be 10X when you can be HIM?" — playful brand-banter billboard concept created for Aman Gupta & OFF/BEAT.',group:'billboard'},
{src:'linkedin/li-05.jpg',title:'Billboard Post Discovery',metric:'99% Out-of-Network',tag:'LinkedIn Analytics',caption:'38,839 impressions & 26,923 members reached with 99% out-of-network reach.',group:'billboard'},
{src:'linkedin/li-03.jpg',title:'7-Day LinkedIn Content Performance',metric:'+4,121% Growth',tag:'7-Day Surge',caption:'92,856 cumulative impressions and 61,835 members reached in a single 7-day sprint.',group:'overview'}
]},
{id:'events',title:'Events & Achievements',brief:'Campaigns, sponsorships and storytelling for campus events.',role:'Code Kumbh hackathons (45+ teams), TEDxJabalpur core team, Advisory Lead for JEC Initiatives',tools:'Canva, Instagram, Excel',result:'~450 participants across hackathons; posters, reels and sponsorship drives',metric:450,metricSuffix:'+',metricLabel:'participants'},
{id:'internship',title:'DRDO Research Internship',brief:'Research analytics and team leadership at DIPR, DRDO (May–Jul 2026).',role:'Research Analytics Intern leading a psychology lab cohort',tools:'Excel, Data Analysis, Research Reporting',result:'Led a team of 10 interns and submitted the project one week before the deadline',metric:10,metricSuffix:'',metricLabel:'interns led at DIPR, DRDO',story:[
'Working as a Research Analytics Intern at the Defence Institute of Psychological Research (DIPR), DRDO under the Ministry of Defence gave me hands-on exposure to structured behavioural research inside a high-discipline lab environment.',
'I led a cohort of 10 interns across data collation, analysis, and research documentation—turning raw psychological study inputs into clear, verifiable findings.',
'By setting clear milestones and tight review loops across the team, we completed and submitted the final research deliverable one full week ahead of the deadline.'
],gallery:[
{src:'internship/drdo-campus.jpg',alt:'Shreya Pachori holding her DIPR DRDO Trainee ID outside campus',caption:'DIPR, DRDO · Trainee'},
{src:'internship/drdo-badge.jpg',alt:'Ministry of Defence DIPR DRDO Trainee ID card',caption:'Ministry of Defence · DIPR-DRDO ID'}]}]
export const tracks=[
{n:'01',t:'Creative Strategist & Brand Manager',r:'Main Kavi Nahi (Instagram)',d:'2026–Present',more:'Scripts, calendars, hooks, partnerships and weekly performance reviews.'},
{n:'02',t:'Research Analytics Intern',r:'DIPR, DRDO',d:'May–Jul 2026',more:'Led a team of 10 interns and submitted one week before the deadline.'},
{n:'03',t:'Freelance Content Writer & Scriptwriter',r:'Independent Clients',d:'2 years',more:'Poetry, scripts, hooks, website copy, push notifications.'}]
export const skills=[
['Campaign Planning','Content Calendars','Instagram','Reels','Brand Voice','Creator Collaborations','Sponsorship Outreach','Analytics & KPI Tracking'],
['Scriptwriting','Copywriting','Hook Writing','Storytelling','Consumer Psychology','Canva','Excel','ChatGPT','Claude','Gemini']]
export const achievements=['Jigyasa National-Level — District Top 3, twice (essay writing & elocution)','Department Rank 2','TEDxJabalpur core team','Code Kumbh hackathons']
export type AchievementPhoto={src:string;title:string;tag:string;caption:string}
export const achievementPhotos:AchievementPhoto[]=[
{src:'achievements/ach-01.jpg',title:'Wall of Honors & Trophies',tag:'Showcase · Collection',caption:'A curated shelf of trophies, medals, and certificates earned across academics, writing, science, and leadership.'},
{src:'achievements/ach-02.jpg',title:'National Science Drama Trophy',tag:'State Level · 3rd Prize',caption:'Rashtriya Vigyan Natika Utsav 2019–20 — State-level 3rd Prize trophy on the theme Science & Society.'},
{src:'achievements/ach-03.jpg',title:'District Essay Competition Medal',tag:'Medineed · 2019',caption:'Medal awarded at the District-Level Essay Competition organized by Dainik Jay Lok & Mitra Sangh.'},
{src:'achievements/ach-04.jpg',title:'Leadership Award',tag:'St. Xavier’s · 2019',caption:'Certificate of Achievement awarded for high standard of excellence in Leadership.'},
{src:'achievements/ach-05.jpg',title:'All India Essay Writing Event',tag:'UN Information Centre · 2018',caption:'Certificate of Merit & Honorable Mention organized by Shri Ram Chandra Mission and UN Information Centre for India & Bhutan.'},
{src:'achievements/ach-06.jpg',title:'Jigyasa Science Program',tag:'State Level · 2019',caption:'State-level participation certificate in Jigyasa Science Popularization Program supported by Dept. of Atomic Energy.'},
{src:'achievements/ach-07.jpg',title:'Rashtriya Vigyan Natika Utsav',tag:'State Level · 3rd Place',caption:'Official State-level certificate for securing 3rd Place in the National Science Drama Festival 2019–20.'},
{src:'achievements/ach-08.jpg',title:'West India Science Fair',tag:'Zonal Level · 1st Place',caption:'Secured 1st Place in Science Drama at the Zonal West India Science Fair (IASE Jabalpur, 2019–20).'},
{src:'achievements/ach-09.jpg',title:'District Essay Competition (Hindi)',tag:'District Level · 2nd Prize',caption:'2nd Prize in District-Level Essay Competition 2019 organized with Nagar Nigam Jabalpur & Mitra Sangh.'},
{src:'achievements/ach-10.jpg',title:'District Essay Competition',tag:'District Level · 2nd Prize',caption:'Certificate of Merit for 2nd Place in the 2019 District-Level Essay Competition.'},
{src:'achievements/ach-11.jpg',title:'Certificate of Social Service',tag:'HelpAge India',caption:'Special appreciation from HelpAge India for creating awareness and raising funds for elderly care.'},
{src:'achievements/ach-12.jpg',title:'Lakeeron Ka Safar',tag:'Mitra Sangh · 2019',caption:'Certificate of Merit for the drawing competition in memory of artist Shri Vijay Thakur.'},
{src:'achievements/ach-13.jpg',title:'Awadhi Mahotsav Painting',tag:'MP Tourism · 2015–16',caption:'Prashasti Patra from Madhya Pradesh State Tourism Development Corporation for painting at Awadhi Mahotsav.'},
{src:'achievements/ach-14.jpg',title:'Rangeela Rangraja Contest',tag:'School Level Winner',caption:'Certificate of Appreciation from Pidilite Industries as School Level Winner.'}
]
