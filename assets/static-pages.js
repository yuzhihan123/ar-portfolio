import { i as react } from './framework-CXnKph_e.js';
import Portfolio, { PastProjects } from './page-BF0vudud.js?v=12ce6bada66f';
import { StageSyncDetail } from './StageSyncDetail-BKSC_3HN.js?v=3bef63795290';
import { AboutMeDetail } from './AboutMeDetail-CvB5rU5v.js';
import { AvmApaDetail } from './AvmApaDetail-CEerx_TU.js';
import { TransitionController } from './TransitionController-CZJnLwVM.js';
import { sitePath } from './site-path.js';
const h = react().createElement;
function header(className) {
  return h('header', {className},
    h('a', {className:'detail-return',href:sitePath('')}, '← RETURN'),
    h('div', {className:'detail-identity'}, 'ZHIHAN YU ', h('span',null,'｜'), ' PORTFOLIO'),
    h('a', {className:'contact-button',href:'mailto:yuzhihan123@126.com'}, 'CONTACT ',h('b',null,'↗')));
}
function About() { return h('main',{className:'about-detail-page about-standalone-page'},header('detail-topbar about-standalone-topbar'),h(AboutMeDetail)); }
function Avm() { return h(TransitionController,null,h('main',{className:'avm-standalone-page'},header('detail-topbar avm-standalone-topbar'),h(AvmApaDetail))); }
function Past() { return h('main',{className:'portfolio is-idle',style:{'--accent':'#c5e2d0'}},
  h('div',{className:'grain','aria-hidden':'true'}),
  h('aside',{className:'project-detail past-projects-detail-page is-open',style:{viewTransitionName:'none'},'aria-hidden':false},
    header('detail-topbar'),h(PastProjects)));
}
export const pages = {home:Portfolio, stagesync:StageSyncDetail, about:About, avm:Avm, past:Past};
