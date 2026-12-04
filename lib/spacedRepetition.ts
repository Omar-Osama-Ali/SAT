export type ReviewRating='Again'|'Hard'|'Good'|'Easy';
export function nextReviewInterval(currentInterval:number,rating:ReviewRating):number {
  if(rating==='Again')return 1;
  if(rating==='Hard')return 1;
  if(rating==='Good')return Math.max(2,currentInterval?Math.round(currentInterval*2):2);
  return Math.max(4,currentInterval?Math.round(currentInterval*3):4);
}
export function scheduleNextReview(now:number,currentInterval:number,rating:ReviewRating):{interval:number;dueAt:string} {
  const interval=nextReviewInterval(currentInterval,rating);
  return {interval,dueAt:new Date(now+interval*86400000).toISOString()};
}
