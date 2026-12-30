import raw from "./images.json";
export type SpaceImage={src:string;title:string;credit:string;date:string;alt:string;caption?:string};
export const images=raw as Record<string,SpaceImage>;
export const img=(key:string):SpaceImage=>images[key]||images.hero;
const rules:[RegExp,string][]=[
[/mercury/,"mercury"],[/venus/,"venus"],[/mars|jezero|perseverance/,"mars"],[/curiosity/,"curiosity"],[/jupiter/,"jupiter"],
[/saturn/,"saturn"],[/uranus/,"uranus"],[/neptune/,"neptune"],[/pluto|new-horizons/,"pluto"],[/ceres|dwarf/,"dwarf"],
[/europa/,"europa"],[/titan|dragonfly/,"titan"],[/enceladus/,"enceladus"],[/ganymede|juice/,"ganymede"],[/callisto/,"callisto"],
[/\bio\b/,"io"],[/moon|lunar|apollo|artemis|chandrayaan/,"moon"],[/earth/,"earth"],[/sun|solar|parker/,"sun"],
[/black-hole|event-horizon|accretion/,"blackhole"],[/gravitational/,"blackhole2"],[/nebula|nebulae/,"nebula"],
[/supernova/,"supernova"],[/andromeda/,"andromeda"],[/milky/,"milkyway"],[/galax/,"galaxy"],[/star|pulsar/,"stars"],
[/exoplanet|habitable|astrobiology|life/,"exoplanet"],[/webb|james-webb/,"webb"],[/hubble/,"hubble"],[/telescope|astronomy|observ/,"telescope"],
[/voyager/,"voyager"],[/cassini/,"cassini"],[/rosetta|comet/,"comet"],[/asteroid|bennu|dart|hayabusa/,"dart"],
[/iss|station|tiangong/,"iss"],[/astronaut|gagarin/,"astronaut"],[/rocket|starship|spacex|crew/,"rocket"],
[/agenc|nasa|esa|isro|jaxa|roscosmos|cnsa/,"agency"],[/data|satellite/,"data"],[/learn|quiz|glossary/,"learn"],
[/timeline|sputnik/,"timeline"],[/universe|cosmolog|big-bang|dark/,"universe"],[/eclipse/,"eclipse"],[/aurora/,"aurora"],
[/kuiper|oort/,"kuiper"],[/quasar/,"quasar"],[/white-dwarf/,"whitedwarf"],[/mission/,"apollo"],[/ai-discovery|compare|interactive|search/,"nebula2"],
];
export function imgFor(path:string,title=""):SpaceImage{
 const s=(path+" "+title).toLowerCase();
 for(const[re,key]of rules)if(re.test(s))return img(key);
 const keys=Object.keys(images);let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;
 return images[keys[h%keys.length]];
}
export const imageCount=Object.keys(images).length;
