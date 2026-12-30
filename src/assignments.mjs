// SPDX-License-Identifier: GPL-3.0-only
import {templateProject} from './templates.mjs';
export const assignmentFormat='electrical-lab-assignment',answerFormat='electrical-lab-answer';
function taskText(value,max,required=true){if(typeof value!=='string'||value.length>max||(required&&!value.trim()))throw Error('Invalid assignment text');return value.trim()}
export function makeAssignment(id,title,question,starter){
 return {format:assignmentFormat,version:1,id:taskText(id,120),title:taskText(title,100),question:taskText(question,6000),starter:templateProject(starter)};
}
export function validateAssignment(x){
 if(!x||x.format!==assignmentFormat||x.version!==1)throw Error('Invalid assignment');
 return makeAssignment(x.id,x.title,x.question,x.starter);
}
export function makeAssignmentAnswer(assignment,student,answer,project){
 const a=validateAssignment(assignment);
 return {format:answerFormat,version:1,assignmentId:a.id,title:a.title,question:a.question,student:taskText(student,120),answer:taskText(answer,6000,false),project:templateProject(project)};
}
export function validateAssignmentAnswer(x){
 if(!x||x.format!==answerFormat||x.version!==1)throw Error('Invalid answer');
 return {format:answerFormat,version:1,assignmentId:taskText(x.assignmentId,120),title:taskText(x.title,100),question:taskText(x.question,6000),student:taskText(x.student,120),answer:taskText(x.answer,6000,false),project:templateProject(x.project)};
}
