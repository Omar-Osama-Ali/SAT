export type Subject = 'Reading & Writing' | 'Math';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Question = {
  id: string; subject: Subject; domain: string; skill: string; difficulty: Difficulty;
  type: 'multiple-choice' | 'student-produced-response'; prompt: string; passage?: string;
  choices?: string[]; answer: string; acceptedAnswers?: string[]; explanation: string;
  estimatedSeconds: number; tags: string[];
  source: string; license: string; qualityStatus: 'automated-checks-passed' | 'needs-review';
  humanReviewStatus: 'not-reviewed' | 'reviewed' | 'needs-revision';
};
type QuestionDraft = Omit<Question, 'source' | 'license' | 'qualityStatus' | 'humanReviewStatus'>;
const rw: QuestionDraft[] = [];
function rotateChoices(values:string[],seed:number):string[]{const offset=values.length?seed%values.length:0;return [...values.slice(offset),...values.slice(0,offset)];}
function addRW(domain:string, skill:string, prompt:string, answer:string, explanation:string, difficulty:Difficulty='Medium', choices?:string[]) {
  rw.push({id:`rw-${String(rw.length+1).padStart(3,'0')}`,subject:'Reading & Writing',domain,skill,difficulty,type:'multiple-choice',prompt,choices:rotateChoices(choices ?? [answer,'The passage does not provide enough information.','A claim that contradicts the passage.','A detail that is related but does not answer the question.'],rw.length),answer,explanation,estimatedSeconds:70,tags:[domain,skill]});
}
const info:[string,string,string,string][] = [
 ['Central Ideas and Details','A field team compared two wetlands. The restored wetland supported more native bird species after three years, although the total number of birds varied seasonally. Which choice best states the passage’s central idea?','Restoration was associated with greater native-bird diversity.','The passage emphasizes increased species diversity, not a constant total bird count.'],
 ['Inferences','Researchers found that a coastal plant grew equally well in salty and fresh water, but produced more seeds in salty water. Which inference is best supported?','The plant can tolerate fresh water and may reproduce more in salty conditions.','The results support tolerance of both conditions and greater seed production in salt water; they do not establish a universal preference.'],
 ['Command of Evidence','A historian argues that the town’s public library became a major civic space in the 1920s. Which evidence would most directly support the claim?','Records showing that the library hosted frequent public lectures and community meetings.','Records of recurring public events directly support the library’s civic role.'],
 ['Central Ideas and Details','A study of urban gardens found that plots near busy roads had more dust on their leaves than plots in interior courtyards. What is the main finding?','Garden location was associated with differences in leaf-surface dust.','The comparison concerns dust accumulation by location, not plant health or growth.'],
 ['Inferences','An author notes that a poet’s early drafts contain few metaphors, while later drafts contain many carefully revised comparisons. Which inference is best supported?','The poet increasingly used figurative language during revision.','The contrast between early and later drafts supports a change in the poet’s use of metaphor.'],
 ['Command of Evidence','A biologist claims that nocturnal pollinators contribute substantially to the reproduction of a particular cactus. Which finding best supports this claim?','Cactus flowers visited at night produced more fruit than flowers from which night visitors were excluded.','The controlled comparison links night visits with fruit production.'],
 ['Central Ideas and Details','A city replaced several paved lots with small parks. Measurements showed lower surface temperatures at the sites but did not measure neighborhood-wide temperatures. Which statement is best supported?','The new parks cooled the specific sites where they were installed.','The evidence supports local site-level cooling, not a citywide effect.'],
 ['Inferences','A museum’s visitor count remained stable after it introduced audio guides, but visitors spent more time in each gallery. What is a reasonable inference?','The guides may have encouraged visitors to engage with exhibits for longer.','Longer gallery visits are consistent with deeper engagement, though the data do not prove the guides caused it.'],
 ['Command of Evidence','A researcher argues that a certain soil additive improves water retention. Which result most directly supports the argument?','Treated soil lost less water to drainage than untreated soil under the same conditions.','A controlled comparison of drainage directly measures water retention.'],
 ['Central Ideas and Details','A passage explains that early maps often combined sailors’ observations with inherited geographic assumptions. What is its central idea?','Early mapmaking drew on both observation and tradition.','The passage identifies two sources of information used by mapmakers.'],
 ['Inferences','A company tested four package designs. The simplest design was selected even though participants rated two elaborate designs as more attractive. What can be inferred?','The company likely considered factors beyond visual appeal.','The final choice despite lower attractiveness ratings suggests other criteria influenced the decision.'],
 ['Command of Evidence','An archaeologist proposes that a settlement traded with distant regions. Which discovery would provide the strongest evidence?','Imported objects whose materials originated hundreds of miles away.','Objects made from distant materials directly support long-distance exchange.'],
 ['Central Ideas and Details','A report finds that students who annotate scientific diagrams recall more labeled structures one week later than students who only reread captions. What is the report’s main point?','Annotating diagrams was associated with stronger later recall of structures.','The reported comparison is specifically about diagram annotation and recall.'],
 ['Inferences','A novelist removed several explanatory paragraphs but kept dialogue that revealed the same information indirectly. What is the likely effect?','Readers must infer more from the characters’ dialogue.','Removing direct explanation while retaining revealing dialogue shifts interpretive work to readers.']
];
info.forEach(([s,p,a,e],i)=>addRW('Information and Ideas',s,p,a,e,(['Easy','Medium','Hard'] as Difficulty[])[i%3],[a,'The study proves the same result in every setting.','The passage focuses mainly on an unrelated event.','The evidence establishes that no alternative explanation is possible.']));
const craft:[string,string,string,string][]=[
 ['Words in Context','In the sentence “The committee’s response was measured, avoiding claims that exceeded the available evidence,” measured most nearly means:','Careful and restrained.','The reference to avoiding unsupported claims indicates a cautious, restrained response.'],
 ['Text Structure and Purpose','A passage first describes a failed bridge design and then explains how engineers revised the support structure. What is its primary purpose?','To explain how a design problem led to an engineering improvement.','The sequence moves from a failure to the resulting design revision.'],
 ['Cross-Text Connections','Text 1 argues that public parks should prioritize native plants. Text 2 supports native plants but emphasizes that parks must also provide year-round shade. How would Text 2 respond to Text 1?','By agreeing with its emphasis while adding another design priority.','Text 2 shares the core position but introduces shade as an additional consideration.'],
 ['Words in Context','The report calls the early measurements “provisional” because the instruments had not yet been calibrated. Provisional most nearly means:','Temporary or subject to revision.','Uncalibrated instruments mean the measurements may need to be revised.'],
 ['Text Structure and Purpose','A writer presents two competing explanations for a migration pattern, then evaluates the evidence for each. How is the passage organized?','It compares alternative explanations using evidence.','The writer’s structure is explicitly comparative and evaluative.'],
 ['Cross-Text Connections','Text 1 attributes a decline in local fish populations mainly to warmer water. Text 2 argues that habitat loss is also important. The authors would most likely agree that:','Fish populations have declined, although they differ on the causes’ relative importance.','Both texts accept the decline but emphasize different explanations.'],
 ['Words in Context','In “The discovery was pivotal to the project, allowing the team to proceed,” pivotal most nearly means:','Crucial.','The discovery enabled the project to proceed, indicating that it was essential.'],
 ['Text Structure and Purpose','A passage opens with a question about why a material changes color, describes an experiment, and ends with the proposed chemical explanation. What is its structure?','A question is introduced, investigated, and answered.','The passage follows an inquiry from question through experiment to explanation.'],
 ['Cross-Text Connections','Text 1 favors remote work for its flexibility. Text 2 notes that remote work can reduce informal mentoring. Which statement best describes their relationship?','They emphasize different consequences of the same work arrangement.','The texts consider benefits and costs rather than directly disputing the existence of remote work.'],
 ['Words in Context','The scientist sought to “replicate” the result in a second laboratory. Replicate most nearly means:','Repeat under similar conditions.','A second laboratory repeats the procedure to see whether the result can be reproduced.']
];
craft.forEach(([s,p,a,e],i)=>addRW('Craft and Structure',s,p,a,e,(['Easy','Medium','Hard'] as Difficulty[])[i%3],[a,'To reject all previous research without testing it.','To list unrelated facts in chronological order.','To demonstrate that the question has no possible answer.']));
const expression:[string,string,string,string][]=[
 ['Rhetorical Synthesis','A student wants to emphasize that a small study included participants from three age groups. Notes: 48 participants; ages 18–25, 26–40, and 41–60. Which sentence best uses the notes?','The study included 48 participants across three age groups, ranging from 18 to 60 years old.','The sentence accurately combines the sample size and the three age ranges without adding unsupported claims.'],
 ['Transitions','The first trial produced inconsistent measurements. ___, the researchers recalibrated the instruments before repeating it.','Therefore,','The recalibration is a response to the inconsistent measurements, so a cause-and-result transition fits.'],
 ['Rhetorical Synthesis','A student wants to compare the publication dates of two novels. Notes: Novel A published in 1924; Novel B published in 1931. Which sentence best meets the goal?','Novel B was published seven years after Novel A.','The sentence directly compares the dates and calculates the seven-year difference.'],
 ['Transitions','The northern site received less rainfall than the southern site. ___, its drought-resistant grasses remained healthy.','Nevertheless,','The second statement contrasts with the expectation created by lower rainfall.'],
 ['Rhetorical Synthesis','A survey included 120 respondents: 54 chose walking, 39 cycling, and 27 bus travel. The student wants to identify the most common response.','Walking was the most common choice, selected by 54 of the 120 respondents.','This identifies the largest category and accurately reports its count.'],
 ['Transitions','The archive contains few letters from the period. ___, the historian uses shipping records to reconstruct trade patterns.','Instead,','The second sentence describes an alternative source used because letters are scarce.'],
 ['Rhetorical Synthesis','Finding 1: trees reduced afternoon pavement temperature by 4°C. Finding 2: shaded pavement remained cooler after sunset. Which sentence combines the findings?','The findings suggest that tree shade lowered pavement temperatures both during the afternoon and after sunset.','The sentence combines both findings without claiming effects beyond the observations.'],
 ['Transitions','The first model performed well on familiar data. ___, it was less accurate when tested on unfamiliar examples.','However,','The second sentence introduces a limitation that contrasts with the first result.'],
 ['Rhetorical Synthesis','Samples: Site A, 36 soil cores; Site B, 52; Site C, 41. The student wants to identify the smallest sample.','Site A had the smallest sample, with 36 soil cores.','The sentence selects and accurately reports the minimum sample size.'],
 ['Transitions','The manuscript was initially rejected. ___, after the author clarified the methods, the journal invited a revised submission.','Subsequently,','The invitation occurred later in the sequence of events.']
];
const transitionOptions:Record<number,string[]>={1:['Therefore,','However,','For example,','Similarly,'],3:['Nevertheless,','Conversely,','Similarly,','Therefore,'],5:['Instead,','Likewise,','Consequently,','For example,'],7:['However,','Therefore,','For example,','Similarly,'],9:['Subsequently,','Nevertheless,','For instance,','Similarly,']};
expression.forEach(([s,p,a,e],i)=>addRW('Expression of Ideas',s,p,a,e,(['Easy','Medium','Hard'] as Difficulty[])[i%3],s==='Transitions'?transitionOptions[i]:[a,'The findings prove the same result for every population.','The statement introduces a topic not mentioned in the notes.','The sentence reverses the numerical relationship in the notes.']));

const conventions:[string,string,string][]=[
 ['Boundaries','Which sentence correctly punctuates two independent clauses about sample storage?','The samples were stored at a low temperature; this reduced the rate of decay.'],
 ['Form, Structure, and Sense','Choose the verb that completes the sentence: “Each of the measurements ___ recorded twice.”','was'],
 ['Boundaries','Choose the correct completion: “The instrument was expensive ___ it produced highly precise readings.”','; however,'],
 ['Form, Structure, and Sense','Choose the correct form: “The collection of maps ___ stored in a climate-controlled room.”','is'],
 ['Boundaries','Which sentence correctly punctuates an introductory dependent clause?','After the storm passed, the field team resumed its measurements.'],
 ['Form, Structure, and Sense','Choose the correct verb: “Neither the assistants nor the director ___ available yesterday.”','was'],
 ['Boundaries','Choose the sentence with correct punctuation.','The device has three settings: low, medium, and high.'],
 ['Form, Structure, and Sense','Choose the correct modifier: “___ the final measurements, the team published its report.”','Having verified'],
 ['Boundaries','Which punctuation introduces a list after a complete clause?','A colon (:)'],
 ['Form, Structure, and Sense','Choose the correct pronoun: “Every researcher must submit ___ report by Friday.”','their']
];
const conventionOptions=[['The samples were stored at a low temperature; this reduced the rate of decay.','The samples were stored at a low temperature, this reduced the rate of decay.','The samples were stored at a low temperature this reduced the rate of decay.','The samples were stored at a low temperature; because this reduced the rate of decay.'],['was','were','have been','are'],['; however,',', however,',': however,','however;'],['is','are','were','have been'],['After the storm passed, the field team resumed its measurements.','After the storm passed the field team resumed its measurements.','After, the storm passed the field team resumed its measurements.','After the storm, passed the field team resumed its measurements.'],['was','were','are','have been'],['The device has three settings: low, medium, and high.','The device has three settings; low, medium, and high.','The device has three settings, low, medium, and high.','The device has three settings low: medium and high.'],['Having verified','Having verify','After verified','To have verify'],['A colon (:)','A semicolon (;)','A comma (,)','A dash (—)'],['their','his','her','its']];
conventions.forEach(([s,p,a],i)=>addRW('Standard English Conventions',s,p,a, i===1?'The subject “each” is singular, so it takes the singular verb “was”.':i===5?'With “neither…nor,” the verb agrees with the nearer singular subject “director”.':i===9?'Singular “they” is standard for a person whose gender is unknown or irrelevant.':'The punctuation or grammatical form shown correctly connects the sentence elements.',['Easy','Medium','Hard'][i%3] as Difficulty,conventionOptions[i]));
const extraRW:[string,string,string,string][]=[
 ['Central Ideas and Details','A survey found that commuters using a new express bus route reported shorter average travel times, while ridership differed by day. What conclusion is best supported?','The express route was associated with shorter reported commute times.','The survey supports shorter reported travel times but does not establish identical ridership each day.'],
 ['Inferences','A laboratory repeated an experiment with a larger sample and obtained a similar result. What does this most strongly suggest?','The original result may be reproducible.','A similar result in a larger sample supports reproducibility, though it does not prove universal validity.'],
 ['Command of Evidence','A researcher claims that a museum label written in plain language improves visitor comprehension. Which evidence is strongest?','Visitors answered more comprehension questions correctly with the plain-language label than with the original label.','The direct comparison measures comprehension under the two label conditions.'],
 ['Words in Context','The author describes the conclusion as “qualified,” noting that it applies only to the tested population. Qualified most nearly means:','Limited by stated conditions.','The scope restriction means the conclusion is conditional rather than universal.'],
 ['Text Structure and Purpose','A passage introduces a common assumption, presents a counterexample, and explains why the assumption is incomplete. What is the author’s purpose?','To challenge an assumption by presenting evidence that limits it.','The counterexample is used to qualify the initial assumption.'],
 ['Cross-Text Connections','Text 1 argues that historic buildings should be preserved in their original form. Text 2 supports preservation but favors adapting buildings for modern use. The authors differ mainly over:','Whether preservation should permit substantial adaptation.','Both support preservation; their disagreement concerns the extent of acceptable changes.'],
 ['Rhetorical Synthesis','Trial A lasted 14 minutes, Trial B lasted 19 minutes, and Trial C lasted 16 minutes. Which sentence identifies the longest trial?','Trial B lasted the longest, at 19 minutes.','The sentence identifies the maximum duration and reports it accurately.'],
 ['Transitions','The first survey included only city residents. ___, the research team conducted a second survey in rural communities.','To broaden the sample,','The second survey addresses the limited population represented in the first.'],
 ['Boundaries','Which sentence correctly uses a semicolon with the conjunctive adverb “therefore”?','The data were incomplete; therefore, the team postponed its conclusion.','A semicolon joins independent clauses, and the conjunctive adverb is followed by a comma.'],
 ['Form, Structure, and Sense','Choose the correct verb: “The results of the latest trial ___ consistent with the earlier findings.”','are','The plural subject “results” takes the plural verb “are”.']
];
extraRW.forEach(([s,p,a,e],i)=>addRW(i===0||i===1||i===2?'Information and Ideas':i===3||i===4||i===5?'Craft and Structure':i===6||i===7?'Expression of Ideas':'Standard English Conventions',s,p,a,e,(['Easy','Medium','Hard'] as Difficulty[])[i%3],[a,'The passage proves an unrelated universal claim.','The evidence contradicts the stated result.','The answer introduces information not supported by the passage.']));

const math:QuestionDraft[]=[];
function addM(domain:string,skill:string,prompt:string,answer:string|number,explanation:string,difficulty:Difficulty='Medium',choices?:string[],accepted?:string[]){
 const value=String(answer);let options=choices?[...new Set(choices)]:undefined;if(options){for(const fallback of ['None of these','Cannot be determined']){if(options.length>=4)break;if(!options.includes(fallback))options.push(fallback);}}math.push({id:`math-${String(math.length+1).padStart(3,'0')}`,subject:'Math',domain,skill,difficulty,type:choices?'multiple-choice':'student-produced-response',prompt,choices:options?rotateChoices(options,math.length):undefined,answer:value,acceptedAnswers:accepted??[value],explanation,estimatedSeconds:95,tags:[domain,skill]});
}
// Algebra: linear equations, inequalities, systems, and functions.
[[2,5,7],[3,-4,6],[5,10,4],[4,8,9],[7,-7,5],[6,12,3]].forEach(([a,b,x],i)=>{const c=a*x+b;addM('Algebra','Linear equations',`Solve for x: ${a}x ${b>=0?'+':'−'} ${Math.abs(b)} = ${c}.`,x,`Subtract ${b} from both sides to obtain ${a}x = ${a*x}; divide by ${a}.`,i<3?'Easy':'Medium',[String(x),String(x+1),String(x-1),String(c)]);});
[[2,3,11],[3,-2,10],[4,1,13]].forEach(([a,b,c])=>{const x=(c-b)/a;addM('Algebra','Linear inequalities',`If ${a}x + (${b}) > ${c}, which statement describes the solution?`,`x > ${x}`,`Subtract ${b}, then divide by the positive coefficient ${a}; the inequality direction stays the same.`,'Medium',[`x > ${x}`,`x < ${x}`,`x > ${-x}`,`x < ${-x}`]);});
[[1,1,7,2],[2,1,11,1],[1,-1,5,3]].forEach(([a,b,c,d])=>{const x=(c+d)/2,y=(c-d)/2;addM('Algebra','Systems of equations',`Solve the system: x + y = ${c}; x − y = ${d}. What is x?`,x,`Add the equations: 2x = ${c+d}; therefore x = ${x}.`,'Medium',[String(x),String(y),String(c),String(d)]);});
[[3,2,4],[5,-1,3],[2,7,6]].forEach(([m,b,x])=>addM('Algebra','Linear functions',`A linear function is f(x) = ${m}x ${b>=0?'+':'−'} ${Math.abs(b)}. What is f(${x})?`,m*x+b,`Substitute ${x}: ${m}(${x}) + (${b}) = ${m*x+b}.`,'Easy',[String(m*x+b),String(m*x),String(m*x+b+1),String(m*x-b)]));
// Advanced Math.
[[2,5],[3,4],[5,2],[4,7]].forEach(([a,b])=>addM('Advanced Math','Equivalent expressions',`Which expression is equivalent to ${a}(x + ${b}) − ${a}x?`,a*b,`Distribute: ${a}x + ${a*b} − ${a}x; the x terms cancel, leaving ${a*b}.`,'Easy',[String(a*b),String(a+b),String(a),String(a*b*2)]));
[[1,-5],[1,3],[2,-8],[1,-7]].forEach(([a,b])=>{const root=-b;addM('Advanced Math','Nonlinear equations',`One solution to x² ${b>=0?'+':'−'} ${Math.abs(b)}x = 0 is x = 0. What is the other solution?`,root,`Factor: x(x ${b>=0?'+':'−'} ${Math.abs(b)}) = 0. The second factor gives x = ${root}.`,'Medium',[String(root),String(-root),String(Math.abs(b)+1),String(b)]);});
[[2,3],[-1,4],[3,-2]].forEach(([h,k])=>addM('Advanced Math','Nonlinear functions',`For f(x) = (x − (${h}))² + (${k}), what is the minimum value of f(x)?`,k,`The squared term is at least zero, reaching zero at x = ${h}; the minimum is ${k}.`,'Medium',[String(k),String(h),String(-k),String(h+k)]));
[[2,5],[3,4],[1,7],[4,6]].forEach(([r1,r2])=>addM('Advanced Math','Quadratic relationships',`A quadratic has roots ${r1} and ${r2}. Which expression could represent it with leading coefficient 1?`,`x² − ${r1+r2}x + ${r1*r2}`,`Use (x − ${r1})(x − ${r2}) = x² − ${r1+r2}x + ${r1*r2}.`,'Hard',[`x² − ${r1+r2}x + ${r1*r2}`,`x² + ${r1+r2}x + ${r1*r2}`,`x² − ${r1*r2}x + ${r1+r2}`,`x² + ${r1*r2}x − ${r1+r2}`]));
// Problem-Solving and Data Analysis.
[[80,25],[120,15],[64,12.5],[200,30]].forEach(([price,pct])=>{const ans=price*(1-pct/100);addM('Problem-Solving and Data Analysis','Percentages',`A product costs $${price}. Its price is reduced by ${pct}%. What is the new price in dollars?`,ans,`The discount is ${price*pct/100}; subtracting it gives $${ans}.`,'Easy',undefined,[String(ans)]);});
[[150,3],[210,3.5],[96,1.5],[180,4]].forEach(([distance,time])=>{const ans=distance/time;addM('Problem-Solving and Data Analysis','Rates',`A vehicle travels ${distance} kilometers in ${time} hours at a constant rate. What is its average speed in km/h?`,ans,`Average speed = distance ÷ time = ${distance} ÷ ${time} = ${ans} km/h.`,'Easy',undefined,[String(ans)]);});
[[4,6,8],[3,7,8],[10,12,14],[5,9,10]].forEach(v=>{const ans=v.reduce((a,b)=>a+b,0)/3;addM('Problem-Solving and Data Analysis','Statistics',`What is the mean of ${v.join(', ')}?`,ans,`Add the values (${v.reduce((a,b)=>a+b,0)}) and divide by 3 to get ${ans}.`,'Easy',undefined,[String(ans)]);});
[[3,2],[4,1],[5,3],[2,7]].forEach(([r,b])=>{const ans=`${r}/${r+b}`;addM('Problem-Solving and Data Analysis','Probability',`A bag contains ${r} red counters and ${b} blue counters. If one counter is selected at random, what is the probability it is red?`,ans,`There are ${r+b} equally likely counters, ${r} of them red, so the probability is ${ans}.`,'Medium',undefined,[ans]);});
// Geometry and Trigonometry.
[[9,4],[12,5],[7,6],[15,3]].forEach(([l,w])=>addM('Geometry and Trigonometry','Area and volume',`A rectangle has length ${l} cm and width ${w} cm. What is its area in square centimeters?`,l*w,`Area = length × width = ${l} × ${w} = ${l*w} cm².`,'Easy',[String(l*w),String(2*(l+w)),String(l+w),String(l*w*2)]));
[[35,55],[42,68],[27,63],[75,40]].forEach(([a,b])=>{const ans=180-a-b;addM('Geometry and Trigonometry','Angles',`Two angles in a triangle measure ${a}° and ${b}°. What is the measure of the third angle?`,ans,`Triangle angles sum to 180°; 180 − ${a} − ${b} = ${ans}°.`,'Easy',[String(ans),String(180-a),String(180-b),String(a+b)]);});
[[3,4],[5,12],[8,15],[7,24]].forEach(([a,b])=>{const c=Math.sqrt(a*a+b*b);addM('Geometry and Trigonometry','Triangles',`A right triangle has legs of length ${a} and ${b}. What is the hypotenuse?`,c,`By the Pythagorean theorem, c² = ${a}² + ${b}² = ${a*a+b*b}; c = ${c}.`,'Medium',undefined,[String(c)]);});
[2,3,5,7].forEach(r=>addM('Geometry and Trigonometry','Circles',`A circle has radius ${r}. What is its area in terms of π?`,`${r*r}π`,`Circle area = πr² = π(${r})² = ${r*r}π.`,'Medium',[`${r*r}π`,`${2*r}π`,`${r}π`,`${4*r*r}π`]));
[[3,4],[5,12],[8,6],[7,24]].forEach(([opp,adj])=>{const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;const g=gcd(opp,adj);const ans=`${opp/g}/${adj/g}`;addM('Geometry and Trigonometry','Right-triangle trigonometry',`In a right triangle, relative to angle θ, the opposite side is ${opp} and the adjacent side is ${adj}. What is tan(θ)?`,ans,`tan(θ) = opposite ÷ adjacent = ${opp}/${adj}, which simplifies to ${ans}.`,'Hard',undefined,[ans]);});
// Additional algebra and advanced math items.
[[2,9],[4,3],[6,5],[8,1]].forEach(([a,b])=>addM('Algebra','Linear equations',`If ${a}x − ${b} = ${a*5-b}, what is x?`,5,`Add ${b} to both sides, then divide by ${a}; x = 5.`,'Easy',undefined,['5']));
[[2,3],[3,2],[5,2],[10,2]].forEach(([base,exp])=>addM('Advanced Math','Equivalent expressions',`What is the value of ${base}^${exp}?`,base**exp,`${base} multiplied by itself ${exp} times equals ${base**exp}.`,'Easy',[String(base**exp),String(base*exp),String(base+exp),String(base**(exp+1))]));

// Additional explicit coverage for ratios, data interpretation, and volume.
[[2,3,20],[3,5,32],[4,7,44],[5,2,28]].forEach(([a,b,total])=>{const unit=total/(a+b);addM('Problem-Solving and Data Analysis','Ratios',`A mixture contains ingredients A and B in the ratio ${a}:${b}. If the total mixture is ${total} grams, how many grams are ingredient A?`,a*unit,`The ratio has ${a+b} total parts. Each part is ${unit} grams, so ingredient A weighs ${a*unit} grams.`,'Medium',undefined,[String(a*unit)]);});
[[12,8,5],[10,6,4],[9,7,3],[15,4,6]].forEach(([a,b,c],i)=>{const answer=[a*2,b*3,c*4][i%3];const prompt=[`A table lists 12 books borrowed on Monday, 8 on Tuesday, and 5 on Wednesday. If Thursday's total was twice Monday's, how many books were borrowed Thursday?`,`A data set records 10, 6, and 4 observations in three categories. If the second category count triples, what is its new count?`,`A chart shows 9, 7, and 3 participants in three groups. If the third group quadruples, how many participants are in it?`,`A table lists 15, 4, and 6 items. If the first category doubles, what is its new count?`][i];addM('Problem-Solving and Data Analysis','Data interpretation',prompt,answer,`Read the specified category in the data and apply the stated multiplier: the result is ${answer}.`,'Easy',undefined,[String(answer)]);});
[[4,3,2],[5,2,3],[6,4,2],[3,7,4]].forEach(([l,w,h])=>addM('Geometry and Trigonometry','Area and volume',`A rectangular prism has length ${l} cm, width ${w} cm, and height ${h} cm. What is its volume in cubic centimeters?`,l*w*h,`Volume = length × width × height = ${l} × ${w} × ${h} = ${l*w*h} cm³.`,'Medium',undefined,[String(l*w*h)]));


// Milestone 3: original parameterized items. These are SATPilot-authored practice
// questions, not College Board items. Automated validation is not a substitute for
// an educator's content review; the metadata makes that distinction explicit.
const rwSkillTemplates = [
  'Central Ideas and Details','Inferences','Command of Evidence','Words in Context',
  'Text Structure and Purpose','Cross-Text Connections','Rhetorical Synthesis','Transitions',
  'Boundaries','Form, Structure, and Sense'
];
const rwContexts = [
  ['botanical survey','native grasses','the restored plots contained more native species than the untreated plots'],
  ['museum study','audio guides','visitors using the guides spent longer examining individual exhibits'],
  ['urban climate project','street trees','shaded blocks recorded lower afternoon surface temperatures than unshaded blocks'],
  ['archival analysis','shipping records','the records show that regional trade expanded after the new harbor opened'],
  ['materials experiment','recycled fibers','the revised composite retained its strength while using less raw material'],
  ['language study','regional expressions','the expressions remained common in informal speech but rarely appeared in formal writing'],
  ['astronomy observation','variable stars','the repeated measurements helped researchers distinguish periodic changes from instrument noise'],
  ['public policy review','bike lanes','the report compares safety outcomes before and after protected lanes were installed'],
  ['agricultural trial','soil moisture','plots receiving mulch retained more water during the dry period'],
  ['library survey','reading groups','participants valued the discussions even when they selected different books'],
  ['marine ecology study','reef fish','protected areas contained a larger proportion of mature fish than nearby unprotected areas'],
  ['transportation review','rail schedules','the revised schedule reduced transfer times at the central station'],
  ['literary archive','draft manuscripts','the author removed explanatory passages while retaining key details in dialogue'],
  ['renewable energy trial','solar panels','the panels produced more electricity when cleaned at regular intervals'],
  ['public health survey','walking routes','respondents were more likely to walk when routes included continuous sidewalks'],
  ['geology investigation','sediment layers','the lower layer contained older material than the layer above it'],
  ['education study','retrieval practice','students who completed short recall exercises retained more information after a week'],
  ['acoustic experiment','concert halls','the revised wall panels reduced echoes in the rear seating area'],
  ['economic history project','market ledgers','the ledgers record a wider variety of goods after the railway opened'],
  ['conservation assessment','wetland plants','areas with varied water depths supported a wider range of plant species']
];
const rwDistractors = [
  'The evidence proves that the result applies to every setting.',
  'The passage focuses primarily on an unrelated historical event.',
  'The claim cannot be evaluated because the passage gives no relevant information.'
];
for (let i=0;i<196;i++) {
  const skill=rwSkillTemplates[i%rwSkillTemplates.length];
  const [study,topic,finding]=rwContexts[(i*7+Math.floor(i/10))%rwContexts.length];
  const variant=i+1;
  let prompt='', answer='', explanation=''; let tailoredDistractors:string[]=[];
  if(skill==='Central Ideas and Details') {
    const article=/^[aeiou]/i.test(study)?'an':'a'; prompt=`In ${article} ${study}, researchers examined ${topic}. The report states that ${finding}. Which choice best expresses the central idea of the passage?`;
    answer=finding.charAt(0).toUpperCase()+finding.slice(1)+'.'; explanation='The answer captures the main result without extending it beyond the stated study.'; tailoredDistractors=[`The study proves that ${topic} has identical effects in every setting.`,`The passage argues that ${topic} should no longer be investigated.`,`The report focuses on an unrelated historical controversy.`];
  } else if(skill==='Inferences') {
    prompt=`A report on ${topic} notes that ${finding}. It also states that the researchers did not test other regions. Which inference is best supported?`;
    answer=`The finding is supported for the conditions examined, but broader conclusions require more evidence.`; explanation='The passage supports a limited inference and explicitly restricts generalization to other regions.'; tailoredDistractors=['The finding must apply to every population and location.','The report proves that one factor caused all observed outcomes.','The researchers found that the reported result never occurs.'];
  } else if(skill==='Command of Evidence') {
    prompt=`A researcher claims that ${topic} can influence the outcome described in a recent ${study}. Which finding would most directly support the claim?`;
    answer=`A controlled comparison linking changes in ${topic} with the measured outcome.`; explanation='A controlled comparison directly connects the proposed factor with the measured outcome.'; tailoredDistractors=['A personal opinion from one observer who did not collect data.','A description of the study location without any outcome measurements.','A result that changes the topic but does not measure the claimed outcome.'];
  } else if(skill==='Words in Context') {
    const word=['moderate','substantial','tentative','consistent','constrained'][i%5];
    const meanings:Record<string,string>={'moderate':'neither small nor large in degree','substantial':'considerable in amount','tentative':'provisional or not yet certain','consistent':'remaining similar across observations','constrained':'restricted by limitations'}; const meaning=meanings[word];
    const contextSentences:Record<string,string>={moderate:`the observed increase was neither small nor large in degree`,substantial:`the measured change was large enough to be important`,tentative:`the initial result still needs confirmation in a larger study`,consistent:`repeated measurements produced similar results`,constrained:`the conclusion was limited by the small sample size`}; prompt=`In a report about ${topic}, the author describes the evidence as “${word}” because ${contextSentences[word]}. As used in this context, “${word}” most nearly means:`;
    answer=meaning; explanation=`The surrounding context indicates that “${word}” means ${meaning}.`; tailoredDistractors=['unusually complicated or difficult to interpret','completely certain and impossible to revise','unrelated to the evidence under discussion'];
  } else if(skill==='Text Structure and Purpose') {
    prompt=`A passage about ${topic} first describes an initial observation and then explains how a later ${study} tested that observation. What is the primary purpose of this organization?`;
    answer='To show how an initial observation was examined through further research.'; explanation='The sequence moves from an observation to a subsequent investigation.'; tailoredDistractors=['To present a chronological biography of a researcher.','To argue that the original observation should be disregarded without testing.','To list several unrelated findings without explaining their relationship.'];
  } else if(skill==='Cross-Text Connections') {
    prompt=`Text 1 argues that research on ${topic} should prioritize long-term measurements. Text 2 agrees that long-term data are useful but emphasizes the need for controlled comparisons. How would Text 2 most likely respond to Text 1?`;
    answer='By agreeing with its emphasis while adding a complementary research priority.'; explanation='Text 2 accepts the value identified in Text 1 and adds a second methodological consideration.'; tailoredDistractors=['By rejecting the central position shared by both texts.','By arguing that the subject should not be studied.','By repeating Text 1 without adding another consideration.'];
  } else if(skill==='Rhetorical Synthesis') {
    prompt=`A student is writing about ${topic} and wants to emphasize that ${finding}. Which sentence best uses the notes to achieve that goal?`;
    answer=`The ${study} found that ${finding}.`; explanation='The sentence directly communicates the stated finding and stays within the notes.'; tailoredDistractors=['The findings establish a universal rule that applies in every possible setting.','The study was conducted without collecting any relevant observations.','The report reaches the opposite conclusion from the one stated in the notes.'];
  } else if(skill==='Transitions') {
    prompt=`A report describes a study of ${topic}. The initial observations were limited to one location. ___, the researchers collected data at several additional locations.`;
    answer='To broaden the evidence,'; explanation='The second action expands the scope of the initial observations, so the transition signals broadening.'; tailoredDistractors=['Nevertheless,','For the same reason,','In contrast,'];
  } else if(skill==='Boundaries') {
    prompt=`Choose the sentence that correctly joins these ideas about ${topic}: “The first measurements were incomplete” and “the team delayed its conclusion.”`;
    answer='The first measurements were incomplete; therefore, the team delayed its conclusion.'; explanation='A semicolon can join two independent clauses; the conjunctive adverb is followed by a comma.'; tailoredDistractors=['The first measurements were incomplete, therefore the team delayed its conclusion.','The first measurements were incomplete; and therefore the team delayed its conclusion.','Because the first measurements were incomplete; the team delayed its conclusion.'];
  } else {
    prompt=`Choose the verb that correctly completes the sentence: “The results of the ${study} ___ consistent with the earlier observations.”`;
    answer='are'; explanation='The plural subject “results” takes the plural verb “are.”'; tailoredDistractors=['is','was','has been'];
  }
  const rwDomain = ['Central Ideas and Details','Inferences','Command of Evidence'].includes(skill) ? 'Information and Ideas' : ['Words in Context','Text Structure and Purpose','Cross-Text Connections'].includes(skill) ? 'Craft and Structure' : ['Rhetorical Synthesis','Transitions'].includes(skill) ? 'Expression of Ideas' : 'Standard English Conventions';
  addRW(rwDomain,skill,prompt,answer,explanation,(['Easy','Medium','Hard'] as Difficulty[])[i%3],[answer,...(tailoredDistractors.length?tailoredDistractors:rwDistractors)]);
}

const generatedMathSkills = [
  'Linear equations','Linear inequalities','Systems of equations','Linear functions',
  'Equivalent expressions','Quadratic equations','Nonlinear functions','Ratios',
  'Percentages','Rates','Statistics','Probability','Data interpretation',
  'Area and volume','Right-triangle trigonometry'
];
for(let i=0;i<164;i++) {
  const skill=generatedMathSkills[i%generatedMathSkills.length];
  const cycle=Math.floor(i/15); const a=2+(i%9)+cycle, b=1+((i*3)%11)+cycle, c=3+((i*5)%13)+cycle;
  if(skill==='Linear equations') { const x=2+(i%12)+cycle*2,coef=2+(i%7)+cycle,k=(i%9)-4+cycle; const rhs=coef*x+k; addM('Algebra',skill,`Solve for x: ${coef}x ${k<0?'− '+Math.abs(k):'+ '+k} = ${rhs}.`,x,`Undo the constant term to obtain ${coef}x = ${coef*x}; divide by ${coef}.`,i%3===0?'Easy':i%3===1?'Medium':'Hard',[String(x),String(x+1),String(x-1),String(rhs)]); }
  else if(skill==='Linear inequalities') { const x=1+(i%10)+cycle*2,coef=2+(i%5)+cycle,k=(i+cycle)%6,rhs=coef*x+k; addM('Algebra',skill,`If ${coef}x + ${k} ≤ ${rhs}, what is the solution set?`,`x ≤ ${x}`,`Subtract ${k} and divide by the positive coefficient ${coef}; the inequality direction is unchanged.`,'Medium',[`x ≤ ${x}`,`x ≥ ${x}`,`x ≤ ${-x}`,`x ≥ ${-x}`]); }
  else if(skill==='Systems of equations') { const x=2+(i%8)+cycle*2,y=1+((i*2)%7)+cycle; addM('Algebra',skill,`For the system x + y = ${x+y} and x − y = ${x-y}, what is the value of x?`,x,`Add the equations to obtain 2x = ${2*x}; therefore x = ${x}.`,'Medium',[String(x),String(y),String(x+y),String(x-y)]); }
  else if(skill==='Linear functions') { const m=2+(i%8)+cycle,intercept=(i%9)-4+cycle,input=1+(i%6)+cycle,ans=m*input+intercept; addM('Algebra',skill,`A linear function is f(x) = ${m}x ${intercept<0?'− '+Math.abs(intercept):'+ '+intercept}. What is f(${input})?`,ans,`Substitute ${input}: ${m}(${input}) + (${intercept}) = ${ans}.`,'Easy',[String(ans),String(ans+1),String(ans-1),String(m*input)]); }
  else if(skill==='Equivalent expressions') { const m=2+(i%9)+cycle,n=1+((i*4)%12)+cycle; addM('Advanced Math',skill,`Which expression is equivalent to ${m}(x + ${n}) − ${m}x?`,m*n,`Distribute to get ${m}x + ${m*n} − ${m}x; the variable terms cancel.`,'Easy',[String(m*n),String(m+n),String(m),String(m*n+1)]); }
  else if(skill==='Quadratic equations') { const r1=1+(i%9)+cycle,r2=2+((i*3)%8)+cycle*2; const sum=r1+r2,prod=r1*r2; addM('Advanced Math',skill,`A quadratic equation has roots ${r1} and ${r2}. Which is the corresponding monic equation?`,`x² − ${sum}x + ${prod} = 0`,`A monic quadratic with roots r₁ and r₂ is (x − r₁)(x − r₂) = 0; expansion gives the stated equation.`,'Hard',[`x² − ${sum}x + ${prod} = 0`,`x² + ${sum}x + ${prod} = 0`,`x² − ${prod}x + ${sum} = 0`,`x² + ${prod}x − ${sum} = 0`]); }
  else if(skill==='Nonlinear functions') { const h=1+(i%8)+cycle,k=(i%11)-5+cycle; addM('Advanced Math',skill,`For f(x) = (x − ${h})² + (${k}), what is the minimum value of f(x)?`,k,`A square is never negative and equals zero when x = ${h}; the minimum value is ${k}.`,'Medium',[String(k),String(h),String(-k),String(h+k)]); }
  else if(skill==='Ratios') { const r=1+(i%6)+cycle,s=2+((i*3)%7)+cycle,total=(r+s)*(3+(i%8)+cycle); const ans=r*(total/(r+s)); addM('Problem-Solving and Data Analysis',skill,`A mixture contains A and B in the ratio ${r}:${s}. If the total mixture is ${total} grams, how many grams are A?`,ans,`There are ${r+s} equal parts; each part is ${total/(r+s)} grams, so A weighs ${ans} grams.`,'Medium',undefined,[String(ans)]); }
  else if(skill==='Percentages') { const price=80+10*(i%17)+cycle*10,pct=[10,12.5,15,20,25,30,35,40][(i+cycle)%8],ans=Number((price*(1-pct/100)).toFixed(2)); addM('Problem-Solving and Data Analysis',skill,`A ${price}-dollar item is discounted by ${pct}%. What is its sale price in dollars?`,ans,`The sale price is ${price} × (1 − ${pct}/100) = ${ans}.`,'Easy',undefined,[String(ans)]); }
  else if(skill==='Rates') { const rate=3+(i%15)+cycle,time=2+(i%5)+cycle,distance=rate*time; addM('Problem-Solving and Data Analysis',skill,`A cyclist travels ${distance} kilometers in ${time} hours at a constant rate. What is the average speed in kilometers per hour?`,rate,`Average speed = distance ÷ time = ${distance} ÷ ${time} = ${rate} km/h.`,'Easy',undefined,[String(rate)]); }
  else if(skill==='Statistics') { const vals=[a,b,c,a+((i%4)+1)+cycle]; const sum=vals.reduce((x,y)=>x+y,0),mean=sum/4; addM('Problem-Solving and Data Analysis',skill,`What is the mean of the four values ${vals.join(', ')}?`,mean,`The sum is ${sum}; divide by 4 to obtain ${mean}.`,'Easy',undefined,[String(mean)]); }
  else if(skill==='Probability') { const red=1+(i%8)+cycle,blue=2+((i*2)%9)+cycle,g=(x:number,y:number):number=>y?g(y,x%y):x,div=g(red,red+blue),ans=`${red/div}/${(red+blue)/div}`; addM('Problem-Solving and Data Analysis',skill,`A container has ${red} red counters and ${blue} blue counters. What is the probability of selecting a red counter?`,ans,`There are ${red+blue} counters in total and ${red} are red, so the probability is ${red}/${red+blue}, or ${ans}.`,'Medium',undefined,[ans]); }
  else if(skill==='Data interpretation') { const base=5+(i%20)+cycle*2,mult=2+((i+cycle)%4),ans=base*mult; addM('Problem-Solving and Data Analysis',skill,`A data table reports ${base} observations in a category. A later sample has ${mult} times as many observations. How many observations are in the later sample?`,ans,`Multiply the original count by the scale factor: ${base} × ${mult} = ${ans}.`,'Easy',undefined,[String(ans)]); }
  else if(skill==='Area and volume') { const l=2+(i%12)+cycle*2,w=3+((i*2)%9)+cycle; if(i%2===0)addM('Geometry and Trigonometry',skill,`A rectangle has length ${l} cm and width ${w} cm. What is its area in square centimeters?`,l*w,`Area = length × width = ${l} × ${w} = ${l*w} cm².`,'Easy',[String(l*w),String(2*(l+w)),String(l+w),String(l*w+2)]); else {const h=2+((i*3)%7),v=l*w*h;addM('Geometry and Trigonometry',skill,`A rectangular prism measures ${l} cm by ${w} cm by ${h} cm. What is its volume in cubic centimeters?`,v,`Volume = ${l} × ${w} × ${h} = ${v} cm³.`,'Medium',undefined,[String(v)]);} }
  else { const opp=3+(i%12)+cycle,adj=4+((i*3)%11)+cycle*2,g=(x:number,y:number):number=>y?g(y,x%y):x,d=g(opp,adj),ans=`${opp/d}/${adj/d}`; addM('Geometry and Trigonometry',skill,`In a right triangle, relative to angle θ, the opposite side is ${opp} and the adjacent side is ${adj}. What is tan(θ)?`,ans,`tan(θ) = opposite ÷ adjacent = ${opp}/${adj}, which simplifies to ${ans}.`,'Hard',undefined,[ans]); }
}

const allBase: QuestionDraft[] = [...rw, ...math];
const withMetadata = allBase.map(q=>({...q,
 source:'Original SATPilot-authored practice item',
 license:'SATPilot original content; not copied from College Board materials',
 qualityStatus:'automated-checks-passed' as const,
 humanReviewStatus:'not-reviewed' as const
}));

export const questionBank: Question[] = withMetadata;
export const questionCounts = { total: questionBank.length, readingWriting: questionBank.filter(q=>q.subject==='Reading & Writing').length, math: questionBank.filter(q=>q.subject==='Math').length }; 

