/**
 * core-js 3.51.0
 * Â© 2013â€“2025 Denis Pushkarev (zloirock.ru), 2025â€“2026 CoreJS Company (core-js.io). All rights reserved.
 * license: https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE
 * source: https://github.com/zloirock/core-js
 */
!function(t){"use strict";var r,e,n;r=[function(t,r,e){e(1),e(100),e(101),e(102),e(103),e(104),e(105),e(106),e(107),e(108),e(109),e(110),e(111),e(112),e(113),e(114),e(115),e(116),e(130),e(131),e(133),e(143),e(144),e(145),e(147),e(151),e(154),e(156),e(158),e(159),e(160),e(161),e(163),e(164),e(166),e(167),e(169),e(173),e(174),e(175),e(176),e(181),e(182),e(184),e(185),e(186),e(187),e(191),e(192),e(193),e(194),e(195),e(200),e(202),e(203),e(204),e(207),e(208),e(209),e(210),e(211),e(212),e(223),e(225),e(226),e(228),e(229),e(232),e(235),e(241),e(242),e(243),e(244),e(245),e(246),e(250),e(251),e(253),e(254),e(256),e(257),e(259),e(260),e(261),e(262),e(263),e(270),e(271),e(272),e(277),e(278),e(279),e(280),e(282),e(283),e(284),e(286),e(287),e(288),e(289),e(290),e(291),e(292),e(294),e(299),e(300),e(301),e(302),e(94),e(304),e(305),e(312),e(314),e(315),e(316),e(318),e(319),e(320),e(321),e(322),e(324),e(325),e(326),e(327),e(328),e(329),e(331),e(332),e(333),e(334),e(335),e(336),e(337),e(338),e(339),e(342),e(343),e(345),e(346),e(347),e(348),e(349),e(350),e(352),e(354),e(355),e(356),e(357),e(359),e(360),e(362),e(363),e(364),e(365),e(367),e(368),e(369),e(370),e(371),e(372),e(373),e(374),e(375),e(377),e(378),e(379),e(380),e(381),e(382),e(383),e(384),e(385),e(386),e(387),e(389),e(390),e(391),e(392),e(416),e(417),e(418),e(419),e(420),e(421),e(428),e(429),e(430),e(431),e(432),e(433),e(434),e(436),e(437),e(438),e(439),e(440),e(441),e(442),e(443),e(444),e(445),e(453),e(455),e(456),e(458),e(459),e(460),e(461),e(462),e(464),e(474),e(476),e(478),e(480),e(482),e(485),e(487),e(488),e(490),e(493),e(494),e(495),e(496),e(497),e(501),e(502),e(504),e(505),e(506),e(507),e(509),e(510),e(511),e(512),e(513),e(514),e(515),e(517),e(520),e(523),e(526),e(527),e(528),e(529),e(530),e(531),e(532),e(533),e(534),e(535),e(536),e(537),e(538),e(546),e(547),e(548),e(549),e(550),e(551),e(552),e(553),e(554),e(555),e(556),e(557),e(558),e(560),e(561),e(562),e(563),e(564),e(565),e(566),e(567),e(568),e(569),e(570),e(571),e(572),e(573),e(574),e(575),e(576),e(577),e(578),e(579),e(580),e(581),e(582),e(583),e(584),e(585),e(586),e(590),e(592),e(594),e(595),e(596),e(597),e(598),e(601),e(603),e(606),e(608),e(609),e(610),e(612),e(613),e(615),e(616),e(617),e(618),e(619),e(622),e(623),e(627),e(628),e(629),e(630),e(631),e(633),e(634),e(636),e(637),e(638),e(639),e(640),e(641),e(642),e(644),e(646),e(647),e(648),e(649),e(651),e(652),e(653),e(654),e(655),e(657),e(658),e(659),e(660),e(661),e(663),e(664),e(665),e(666),e(667),e(668),e(670),e(671),e(672),e(673),e(674),e(675),e(676),e(678),e(679),e(680),e(681),e(683),e(684),e(687),e(688),e(689),e(691),e(692),e(693),e(694),e(695),e(696),e(697),e(698),e(699),e(700),e(701),e(702),e(703),e(705),e(706),e(707),e(711),e(712),e(713),e(715),e(716),e(717),e(718),e(719),e(720),e(721),e(722),e(723),e(724),e(725),e(728),e(729),e(730),e(731),e(732),e(733),e(734),e(735),e(736),e(737),e(738),e(739),e(740),e(741),e(742),e(743),e(744),e(746),e(747),e(749),e(750),e(752),e(753),e(755),e(756),e(757),e(758),e(759),e(760),e(761),e(762),e(763),e(764),e(765),e(766),e(767),e(768),e(769),e(770),e(771),e(772),e(773),e(776),e(777),e(778),e(779),e(780),e(781),e(784),e(785),e(787),e(788),e(789),e(793),e(794),e(795),e(796),e(799),e(805),e(806),e(807),e(808),e(809),e(810),t.exports=e(811)},function(t,r,e){e(2),e(91),e(93),e(94),e(99)},function(r,e,n){var o=n(3),i=n(4),a=n(8),u=n(14),c=n(36),f=n(6),s=n(26),l=n(7),h=n(38),p=n(24),g=n(46),v=n(12),d=n(18),y=n(68),m=n(11),b=n(71),w=n(73),x=n(57),S=n(75),E=n(66),A=n(5),I=n(44),O=n(72),R=n(10),M=n(47),T=n(77),k=n(34),P=n(53),j=n(54),C=n(40),N=n(33),D=n(78),U=n(79),_=n(81),L=n(82),B=n(51),z=n(83).forEach,W=P("hidden"),V="Symbol",H="prototype",K=B.set,G=B.getterFor(V),q=Object[H],J=i.Symbol,$=J&&J[H],Y=i.RangeError,X=i.TypeError,Q=i.QObject,Z=A.f,tt=I.f,rt=S.f,et=R.f,nt=u([].push),ot=k("symbols"),it=k("op-symbols"),ut=k("wks"),ct=!Q||!Q[H]||!Q[H].findChild,fallbackDefineProperty=function(t,r,e){var n=Z(q,r);return n&&delete q[r],tt(t,r,e),n&&t!==q&&tt(q,r,n),t},ft=f&&l(function(){return 7!==b(tt({},"a",{get:function(){return tt(this,"a",{value:7}).a}})).a})?fallbackDefineProperty:tt,wrap=function(t,r){var e=ot[t]=b($);return K(e,{type:V,tag:t,description:r}),f||(e.description=r),e},st=function defineProperty(t,r,e){t===q&&st(it,r,e),g(t);var n=d(r);return g(e),h(ot,n)?(("enumerable"in e?!e.enumerable:!h(t,n)||h(t,W)&&t[W][n])?(h(t,W)||tt(t,W,m(1,b(null))),t[W][n]=!0):(h(t,W)&&t[W][n]&&(t[W][n]=!1),e=b(e,{enumerable:m(0,!1)})),ft(t,n,e)):tt(t,n,e)},lt=function defineProperties(t,r){var e,n;return g(t),e=v(r),n=w(e).concat($getOwnPropertySymbols(e)),z(n,function(r){f&&!a(ht,e,r)||st(t,r,e[r])}),t},ht=function propertyIsEnumerable(t){var r=d(t),e=a(et,this,r);return!(this===q&&h(ot,r)&&!h(it,r))&&(!(e||!h(this,r)||!h(ot,r)||h(this,W)&&this[W][r])||e)},pt=function getOwnPropertyDescriptor(t,r){var e,n=v(t),o=d(r);if(n!==q||!h(ot,o)||h(it,o))return!(e=Z(n,o))||!h(ot,o)||h(n,W)&&n[W][o]||(e.enumerable=!0),e},gt=function getOwnPropertyNames(t){var r=rt(v(t)),e=[];return z(r,function(t){h(ot,t)||h(j,t)||nt(e,t)}),e},$getOwnPropertySymbols=function(t){var r=t===q,e=rt(r?it:v(t)),n=[];return z(e,function(t){!h(ot,t)||r&&!h(q,t)||nt(n,ot[t])}),n};s||(J=function Symbol(){var r,e,n;if(p($,this))throw new X("Symbol is not a constructor");return r=arguments.length&&arguments[0]!==t?y(arguments[0]):t,e=C(r),n=function(r){var o,u=this===t?i:this;u===q&&a(n,it,r),h(u,W)&&h(u[W],e)&&(u[W][e]=!1),o=m(1,r);try{ft(u,e,o)}catch(c){if(!(c instanceof Y))throw c;fallbackDefineProperty(u,e,o)}},f&&ct&&ft(q,e,{configurable:!0,set:n}),wrap(e,r)},M($=J[H],"toString",function toString(){return G(this).tag}),M(J,"withoutSetter",function(t){return wrap(C(t),t)}),R.f=ht,I.f=st,O.f=lt,A.f=pt,x.f=S.f=gt,E.f=$getOwnPropertySymbols,D.f=function(t){return wrap(N(t),t)},f&&(T($,"description",{configurable:!0,get:function description(){return G(this).description}}),c||M(q,"propertyIsEnumerable",ht,{unsafe:!0}))),o({global:!0,constructor:!0,wrap:!0,forced:!s,sham:!s},{Symbol:J}),z(w(ut),function(t){U(t)}),o({target:V,stat:!0,forced:!s},{useSetter:function(){ct=!0},useSimple:function(){ct=!1}}),o({target:"Object",stat:!0,forced:!s,sham:!f},{create:function create(r,e){return e===t?b(r):lt(b(r),e)},defineProperty:st,defineProperties:lt,getOwnPropertyDescriptor:pt}),o({target:"Object",stat:!0,forced:!s},{getOwnPropertyNames:gt}),_(),L(J,V),j[W]=!0},function(r,e,n){var o=n(4),i=n(5).f,a=n(43),u=n(47),c=n(37),f=n(55),s=n(67);r.exports=function(r,e){var n,l,h,p,g,v=r.target,d=r.global,y=r.stat;if(n=d?o:y?o[v]||c(v,{}):o[v]&&o[v].prototype)for(l in e){if(p=e[l],h=r.dontCallGetSet?(g=i(n,l))&&g.value:n[l],!s(d?l:v+(y?".":"#")+l,r.forced)&&h!==t){if(typeof p==typeof h)continue;f(p,h)}(r.sham||h&&h.sham)&&a(p,"sham",!0),u(n,l,p,r)}}},function(t,r,e){var check=function(t){return t&&t.Math===Math&&t};t.exports=check("object"==typeof globalThis&&globalThis)||check("object"==typeof window&&window)||check("object"==typeof self&&self)||check("object"==typeof global&&global)||check("object"==typeof this&&this)||function(){return this}()||Function("return this")()},function(t,r,e){var n=e(6),o=e(8),i=e(10),a=e(11),u=e(12),c=e(18),f=e(38),s=e(41),l=Object.getOwnPropertyDescriptor;r.f=n?l:function getOwnPropertyDescriptor(t,r){if(t=u(t),r=c(r),s)try{return l(t,r)}catch(e){}if(f(t,r))return a(!o(i.f,t,r),t[r])}},function(t,r,e){var n=e(7);t.exports=!n(function(){return 7!==Object.defineProperty({},1,{get:function(){return 7}})[1]})},function(t,r,e){t.exports=function(t){try{return!!t()}catch(r){return!0}}},function(t,r,e){var n=e(9),o=(function(){}).call;t.exports=n?o.bind(o):function(){return o.apply(o,arguments)}},function(t,r,e){var n=e(7);t.exports=!n(function(){var t=(function(){}).bind();return"function"!=typeof t||t.hasOwnProperty("prototype")})},function(t,r,e){var n={}.propertyIsEnumerable,o=Object.getOwnPropertyDescriptor,i=o&&!n.call({1:2},1);r.f=i?function propertyIsEnumerable(t){var r=o(this,t);return!!r&&r.enumerable}:n},function(t,r,e){t.exports=function(t,r){return{enumerable:!(1&t),configurable:!(2&t),writable:!(4&t),value:r}}},function(t,r,e){var n=e(13),o=e(16);t.exports=function(t){return n(o(t))}},function(t,r,e){var n=e(14),o=e(7),i=e(15),a=Object,u=n("".split);t.exports=o(function(){return!a("z").propertyIsEnumerable(0)})?function(t){return"String"===i(t)?u(t,""):a(t)}:a},function(t,r,e){var n=e(9),o=Function.prototype,i=o.call,a=n&&o.bind.bind(i,i);t.exports=n?a:function(t){return function(){return i.apply(t,arguments)}}},function(t,r,e){var n=e(14),o=n({}.toString),i=n("".slice);t.exports=function(t){return i(o(t),8,-1)}},function(t,r,e){var n=e(17),o=TypeError;t.exports=function(t){if(n(t))throw new o("Can't call method on "+t);return t}},function(r,e,n){r.exports=function(r){return null===r||r===t}},function(t,r,e){var n=e(19),o=e(22);t.exports=function(t){var r=n(t,"string");return o(r)?r:r+""}},function(r,e,n){var o=n(8),i=n(20),a=n(22),u=n(29),c=n(32),f=n(33),s=TypeError,l=f("toPrimitive");r.exports=function(r,e){var n,f;if(!i(r)||a(r))return r;if(n=u(r,l)){if(e===t&&(e="default"),f=o(n,r,e),!i(f)||a(f))return f;throw new s("Can't convert object to primitive value")}return e===t&&(e="number"),c(r,e)}},function(t,r,e){var n=e(21);t.exports=function(t){return"object"==typeof t?null!==t:n(t)}},function(r,e,n){var o="object"==typeof document&&document.all;r.exports="undefined"==typeof o&&o!==t?function(t){return"function"==typeof t||t===o}:function(t){return"function"==typeof t}},function(t,r,e){var n=e(23),o=e(21),i=e(24),a=e(25),u=Object;t.exports=a?function(t){return"symbol"==typeof t}:function(t){var r=n("Symbol");return o(r)&&i(r.prototype,u(t))}},function(r,e,n){var o=n(4),i=n(21);r.exports=function(r,e){return arguments.length<2?i(n=o[r])?n:t:o[r]&&o[r][e];var n}},function(t,r,e){var n=e(14);t.exports=n({}.isPrototypeOf)},function(t,r,e){var n=e(26);t.exports=n&&!Symbol.sham&&"symbol"==typeof Symbol.iterator},function(t,r,e){var n=e(27),o=e(7),i=e(4).String;t.exports=!!Object.getOwnPropertySymbols&&!o(function(){var t=Symbol("symbol detection");return!i(t)||!(Object(t)instanceof Symbol)||!Symbol.sham&&n&&n<41})},function(t,r,e){var n,o,i=e(4),a=e(28),u=i.process,c=i.Deno,f=u&&u.versions||c&&c.version,s=f&&f.v8;s&&(o=(n=s.split("."))[0]>0&&n[0]<4?1:+(n[0]+n[1])),!o&&a&&(!(n=a.match(/Edge\/(\d+)/))||n[1]>=74)&&(n=a.match(/Chrome\/(\d+)/))&&(o=+n[1]),t.exports=o},function(t,r,e){var n=e(4).navigator,o=n&&n.userAgent;t.exports=o?String(o):""},function(r,e,n){var o=n(30),i=n(17);r.exports=function(r,e){var n=r[e];return i(n)?t:o(n)}},function(t,r,e){var n=e(21),o=e(31),i=TypeError;t.exports=function(t){if(n(t))return t;throw new i(o(t)+" is not a function")}},function(t,r,e){var n=String;t.exports=function(t){try{return n(t)}catch(r){return"Object"}}},function(t,r,e){var n=e(8),o=e(21),i=e(20),a=TypeError;t.exports=function(t,r){var e,u;if("string"===r&&o(e=t.toString)&&!i(u=n(e,t)))return u;if(o(e=t.valueOf)&&!i(u=n(e,t)))return u;if("string"!==r&&o(e=t.toString)&&!i(u=n(e,t)))return u;throw new a("Can't convert object to primitive value")}},function(t,r,e){var n=e(4),o=e(34),i=e(38),a=e(40),u=e(26),c=e(25),f=n.Symbol,s=o("wks"),l=c?f["for"]||f:f&&f.withoutSetter||a;t.exports=function(t){return i(s,t)||(s[t]=u&&i(f,t)?f[t]:l("Symbol."+t)),s[t]}},function(t,r,e){var n=e(35),o=Object.create||Object;t.exports=function(t,r){return n[t]||(n[t]=r||o(null))}},function(t,r,e){var n=e(36),o=e(4),i=e(37),a="__core-js_shared__",u=t.exports=o[a]||i(a,{});(u.versions||(u.versions=[])).push({version:"3.51.0",mode:n?"pure":"global",copyright:"Â© 2013â€“2025 Denis Pushkarev (zloirock.ru), 2025â€“2026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE",source:"https://github.com/zloirock/core-js"})},function(t,r,e){t.exports=!1},function(t,r,e){var n=e(4),o=Object.defineProperty;t.exports=function(t,r){try{o(n,t,{value:r,configurable:!0,writable:!0})}catch(e){n[t]=r}return r}},function(t,r,e){var n=e(14),o=e(39),i=n({}.hasOwnProperty);t.exports=Object.hasOwn||function hasOwn(t,r){return i(o(t),r)}},function(t,r,e){var n=e(16),o=Object;t.exports=function(t){return o(n(t))}},function(r,e,n){var o=n(14),i=0,a=Math.random(),u=o(1.1.toString);r.exports=function(r){return"Symbol("+(r===t?"":r)+")_"+u(++i+a,36)}},function(t,r,e){var n=e(6),o=e(7),i=e(42);t.exports=!n&&!o(function(){return 7!==Object.defineProperty(i("div"),"a",{get:function(){return 7}}).a})},function(t,r,e){var n=e(4),o=e(20),i=n.document,a=o(i)&&o(i.createElement);t.exports=function(t){return a?i.createElement(t):{}}},function(t,r,e){var n=e(6),o=e(44),i=e(11);t.exports=n?function(t,r,e){return o.f(t,r,i(1,e))}:function(t,r,e){return t[r]=e,t}},function(t,r,e){var n=e(6),o=e(41),i=e(45),a=e(46),u=e(18),c=TypeError,f=Object.defineProperty,s=Object.getOwnPropertyDescriptor,l="enumerable",h="configurable",p="writable";r.f=n?i?function defineProperty(t,r,e){if(a(t),r=u(r),a(e),"function"==typeof t&&"prototype"===r&&"value"in e&&p in e&&!e[p]){var n=s(t,r);n&&n[p]&&(t[r]=e.value,e={configurable:h in e?e[h]:n[h],enumerable:l in e?e[l]:n[l],writable:!1})}return f(t,r,e)}:f:function defineProperty(t,r,e){if(a(t),r=u(r),a(e),o)try{return f(t,r,e)}catch(n){}if("get"in e||"set"in e)throw new c("Accessors not supported");return"value"in e&&(t[r]=e.value),t}},function(t,r,e){var n=e(6),o=e(7);t.exports=n&&o(function(){return 42!==Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype})},function(t,r,e){var n=e(20),o=String,i=TypeError;t.exports=function(t){if(n(t))return t;throw new i(o(t)+" is not an object")}},function(r,e,n){var o=n(21),i=n(44),a=n(48),u=n(37);r.exports=function(r,e,n,c){var f,s;if(c||(c={}),f=c.enumerable,s=c.name!==t?c.name:e,o(n)&&a(n,s,c),c.global)f?r[e]=n:u(e,n);else{try{c.unsafe?r[e]&&(f=!0):delete r[e]}catch(l){}f?r[e]=n:i.f(r,e,{value:n,enumerable:!1,configurable:!c.nonConfigurable,writable:!c.nonWritable})}return r}},function(r,e,n){var o=n(14),i=n(7),a=n(21),u=n(38),c=n(6),f=n(49).CONFIGURABLE,s=n(50),l=n(51),h=l.enforce,p=l.get,g=String,v=Object.defineProperty,d=o("".slice),y=o("".replace),m=o([].join),b=c&&!i(function(){return 8!==v(function(){},"length",{value:8}).length}),w=String(String).split("String"),x=r.exports=function(r,e,n){"Symbol("===d(g(e),0,7)&&(e="["+y(g(e),/^Symbol\(([^)]*)\).*$/,"$1")+"]"),n&&n.getter&&(e="get "+e),n&&n.setter&&(e="set "+e),(!u(r,"name")||f&&r.name!==e)&&(c?v(r,"name",{value:e,configurable:!0}):r.name=e),b&&n&&u(n,"arity")&&r.length!==n.arity&&v(r,"length",{value:n.arity});try{n&&u(n,"constructor")&&n.constructor?c&&v(r,"prototype",{writable:!1}):r.prototype&&(r.prototype=t)}catch(i){}var o=h(r);return u(o,"source")||(o.source=m(w,"string"==typeof e?e:"")),r};Function.prototype.toString=x(function toString(){return a(this)&&p(this).source||s(this)},"toString")},function(t,r,e){var n=e(6),o=e(38),i=Function.prototype,a=n&&Object.getOwnPropertyDescriptor,u=o(i,"name"),c=u&&"something"===(function something(){}).name,f=u&&(!n||n&&a(i,"name").configurable);t.exports={EXISTS:u,PROPER:c,CONFIGURABLE:f}},function(t,r,e){var n=e(14),o=e(21),i=e(35),a=n(Function.toString);o(i.inspectSource)||(i.inspectSource=function(t){return a(t)}),t.exports=i.inspectSource},function(t,r,e){var n,o,i,a,u,c=e(52),f=e(4),s=e(20),l=e(43),h=e(38),p=e(35),g=e(53),v=e(54),d="Object already initialized",y=f.TypeError;c||p.state?((a=p.state||(p.state=new(0,f.WeakMap))).get=a.get,a.has=a.has,a.set=a.set,n=function(t,r){if(a.has(t))throw new y(d);return r.facade=t,a.set(t,r),r},o=function(t){return a.get(t)||{}},i=function(t){return a.has(t)}):(v[u=g("state")]=!0,n=function(t,r){if(h(t,u))throw new y(d);return r.facade=t,l(t,u,r),r},o=function(t){return h(t,u)?t[u]:{}},i=function(t){return h(t,u)}),t.exports={set:n,get:o,has:i,enforce:function(t){return i(t)?o(t):n(t,{})},getterFor:function(t){return function(r){var e;if(!s(r)||(e=o(r)).type!==t)throw new y("Incompatible receiver, "+t+" required");return e}}}},function(t,r,e){var n=e(4),o=e(21),i=n.WeakMap;t.exports=o(i)&&/native code/.test(String(i))},function(t,r,e){var n=e(34),o=e(40),i=n("keys");t.exports=function(t){return i[t]||(i[t]=o(t))}},function(t,r,e){t.exports={}},function(t,r,e){var n=e(38),o=e(56),i=e(5),a=e(44);t.exports=function(t,r,e){var u,c,f=o(r),s=a.f,l=i.f;for(u=0;u<f.length;u++)n(t,c=f[u])||e&&n(e,c)||s(t,c,l(r,c))}},function(t,r,e){var n=e(23),o=e(14),i=e(57),a=e(66),u=e(46),c=o([].concat);t.exports=n("Reflect","ownKeys")||function ownKeys(t){var r=i.f(u(t)),e=a.f;return e?c(r,e(t)):r}},function(t,r,e){var n=e(58),o=e(65).concat("length","prototype");r.f=Object.getOwnPropertyNames||function getOwnPropertyNames(t){return n(t,o)}},function(t,r,e){var n=e(14),o=e(38),i=e(12),a=e(59).indexOf,u=e(54),c=n([].push);t.exports=function(t,r){var e,n=i(t),f=0,s=[];for(e in n)!o(u,e)&&o(n,e)&&c(s,e);for(;r.length>f;)o(n,e=r[f++])&&(~a(s,e)||c(s,e));return s}},function(t,r,e){var n=e(12),o=e(60),i=e(63),createMethod=function(t){return function(r,e,a){var u,c,f=n(r),s=i(f);if(0===s)return!t&&-1;if(u=o(a,s),t&&e!=e){for(;s>u;)if((c=f[u++])!=c)return!0}else for(;s>u;u++)if((t||u in f)&&f[u]===e)return t||u||0;return!t&&-1}};t.exports={includes:createMethod(!0),indexOf:createMethod(!1)}},function(t,r,e){var n=e(61),o=Math.max,i=Math.min;t.exports=function(t,r){var e=n(t);return e<0?o(e+r,0):i(e,r)}},function(t,r,e){var n=e(62);t.exports=function(t){var r=+t;return r!=r||0===r?0:n(r)}},function(t,r,e){var n=Math.ceil,o=Math.floor;t.exports=Math.trunc||function trunc(t){var r=+t;return(r>0?o:n)(r)}},function(t,r,e){var n=e(64);t.exports=function(t){return n(t.length)}},function(t,r,e){var n=e(61),o=Math.min;t.exports=function(t){var r=n(t);return r>0?o(r,9007199254740991):0}},function(t,r,e){t.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]},function(t,r,e){r.f=Object.getOwnPropertySymbols},function(t,r,e){var n=e(7),o=e(21),i=/#|\.prototype\./,isForced=function(t,r){var e=u[a(t)];return e===f||e!==c&&(o(r)?n(r):!!r)},a=isForced.normalize=function(t){return String(t).replace(i,".").toLowerCase()},u=isForced.data={},c=isForced.NATIVE="N",f=isForced.POLYFILL="P";t.exports=isForced},function(t,r,e){var n=e(69),o=String;t.exports=function(t){if("Symbol"===n(t))throw new TypeError("Cannot convert a Symbol value to a string");return o(t)}},function(r,e,n){var o=n(70),i=n(21),a=n(15),u=n(33)("toStringTag"),c=Object,f="Arguments"===a(function(){return arguments}());r.exports=o?a:function(r){var e,n,o;return r===t?"Undefined":null===r?"Null":"string"==typeof(n=function(t,r){try{return t[r]}catch(e){}}(e=c(r),u))?n:f?a(e):"Object"===(o=a(e))&&i(e.callee)?"Arguments":o}},function(t,r,e){var n={};n[e(33)("toStringTag")]="z",t.exports="[object z]"===String(n)},function(r,e,n){var o,i=n(46),a=n(72),u=n(65),c=n(54),f=n(74),s=n(42),l=n(53),h="prototype",p="script",g=l("IE_PROTO"),EmptyConstructor=function(){},scriptTag=function(t){return"<"+p+">"+t+"</"+p+">"},NullProtoObjectViaActiveX=function(t){t.write(scriptTag("")),t.close();var r=t.parentWindow.Object;return t=null,r},NullProtoObject=function(){try{o=new ActiveXObject("htmlfile")}catch(i){}var t,r,e;NullProtoObject="undefined"!=typeof document?document.domain&&o?NullProtoObjectViaActiveX(o):(r=s("iframe"),e="java"+p+":",r.style.display="none",f.appendChild(r),r.src=String(e),(t=r.contentWindow.document).open(),t.write(scriptTag("document.F=Object")),t.close(),t.F):NullProtoObjectViaActiveX(o);for(var n=u.length;n--;)delete NullProtoObject[h][u[n]];return NullProtoObject()};c[g]=!0,r.exports=Object.create||function create(r,e){var n;return null!==r?(EmptyConstructor[h]=i(r),n=new EmptyConstructor,EmptyConstructor[h]=null,n[g]=r):n=NullProtoObject(),e===t?n:a.f(n,e)}},function(t,r,e){var n=e(6),o=e(45),i=e(44),a=e(46),u=e(12),c=e(73);r.f=n&&!o?Object.defineProperties:function defineProperties(t,r){var e,n,o,f,s;for(a(t),e=u(r),o=(n=c(r)).length,f=0;o>f;)i.f(t,s=n[f++],e[s]);return t}},function(t,r,e){var n=e(58),o=e(65);t.exports=Object.keys||function keys(t){return n(t,o)}},function(t,r,e){var n=e(23);t.exports=n("document","documentElement")},function(t,r,e){var n=e(15),o=e(12),i=e(57).f,a=e(76),u="object"==typeof window&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[];t.exports.f=function getOwnPropertyNames(t){return u&&"Window"===n(t)?function(t){try{return i(t)}catch(r){return a(u)}}(t):i(o(t))}},function(t,r,e){var n=e(14);t.exports=n([].slice)},function(t,r,e){var n=e(48),o=e(44);t.exports=function(t,r,e){return e.get&&n(e.get,r,{getter:!0}),e.set&&n(e.set,r,{setter:!0}),o.f(t,r,e)}},function(t,r,e){var n=e(33);r.f=n},function(t,r,e){var n=e(80),o=e(38),i=e(78),a=e(44).f;t.exports=function(t){var r=n.Symbol||(n.Symbol={});o(r,t)||a(r,t,{value:i.f(t)})}},function(t,r,e){var n=e(4);t.exports=n},function(t,r,e){var n=e(8),o=e(23),i=e(33),a=e(47);t.exports=function(){var t=o("Symbol"),r=t&&t.prototype,e=r&&r.valueOf,u=i("toPrimitive");r&&!r[u]&&a(r,u,function(t){return n(e,this)},{arity:1})}},function(t,r,e){var n=e(44).f,o=e(38),i=e(33)("toStringTag");t.exports=function(t,r,e){t&&!e&&(t=t.prototype),t&&!o(t,i)&&n(t,i,{configurable:!0,value:r})}},function(r,e,n){var o=n(84),i=n(13),a=n(39),u=n(63),c=n(86),f=n(90),createMethod=function(r){var e=1===r,n=2===r,s=3===r,l=4===r,h=6===r,p=7===r,g=5===r||h;return function(v,d,y){for(var m,b,w=a(v),x=i(w),S=u(x),E=o(d,y),A=0,I=0,O=e?c(v,S):n||p?c(v,0):t;S>A;A++)if((g||A in x)&&(b=E(m=x[A],A,w),r))if(e)f(O,A,b);else if(b)switch(r){case 3:return!0;case 5:return m;case 6:return A;case 2:f(O,I++,m)}else switch(r){case 4:return!1;case 7:f(O,I++,m)}return h?-1:s||l?l:O}};r.exports={forEach:createMethod(0),map:createMethod(1),filter:createMethod(2),some:createMethod(3),every:createMethod(4),find:createMethod(5),findIndex:createMethod(6),filterReject:createMethod(7)}},function(r,e,n){var o=n(85),i=n(30),a=n(9),u=o(o.bind);r.exports=function(r,e){return i(r),e===t?r:a?u(r,e):function(){return r.apply(e,arguments)}}},function(t,r,e){var n=e(15),o=e(14);t.exports=function(t){if("Function"===n(t))return o(t)}},function(t,r,e){var n=e(87);t.exports=function(t,r){return new(n(t))(0===r?0:r)}},function(r,e,n){var o=n(88),i=n(89),a=n(20),u=n(33)("species"),c=Array;r.exports=function(r){var e;return o(r)&&(i(e=r.constructor)&&(e===c||o(e.prototype))||a(e)&&null===(e=e[u]))&&(e=t),e===t?c:e}},function(t,r,e){var n=e(15);t.exports=Array.isArray||function isArray(t){return"Array"===n(t)}},function(t,r,e){var n=e(14),o=e(7),i=e(21),a=e(69),u=e(23),c=e(50),noop=function(){},f=u("Reflect","construct"),s=/^\s*(?:class|function)\b/,l=n(s.exec),h=!s.test(noop),p=function isConstructor(t){if(!i(t))return!1;try{return f(noop,[],t),!0}catch(r){return!1}},g=function isConstructor(t){if(!i(t))return!1;switch(a(t)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return h||!!l(s,c(t))}catch(r){return!0}};g.sham=!0,t.exports=!f||o(function(){var t;return p(p.call)||!p(Object)||!p(function(){t=!0})||t})?g:p},function(t,r,e){var n=e(6),o=e(44),i=e(11);t.exports=function(t,r,e){n?o.f(t,r,i(0,e)):t[r]=e}},function(t,r,e){var n=e(3),o=e(23),i=e(38),a=e(68),u=e(34),c=e(92),f=u("string-to-symbol-registry"),s=u("symbol-to-string-registry");n({target:"Symbol",stat:!0,forced:!c},{"for":function(t){var r,e=a(t);return i(f,e)?f[e]:(r=o("Symbol")(e),f[e]=r,s[r]=e,r)}})},function(t,r,e){var n=e(26);t.exports=n&&!!Symbol["for"]&&!!Symbol.keyFor},function(t,r,e){var n=e(3),o=e(38),i=e(22),a=e(31),u=e(34),c=e(92),f=u("symbol-to-string-registry");n({target:"Symbol",stat:!0,forced:!c},{keyFor:function keyFor(t){if(!i(t))throw new TypeError(a(t)+" is not a symbol");if(o(f,t))return f[t]}})},function(r,e,n){var o=n(3),i=n(23),a=n(8),u=n(14),c=n(7),f=n(88),s=n(21),l=n(20),h=n(71),p=n(95),g=n(22),v=n(15),d=n(96),y=n(59).includes,m=n(38),b=n(68),w=n(97),x=n(40),S=n(26),E=n(98),A=String,I=TypeError,O=i("JSON","stringify"),R=i("BigInt"),M=u("".valueOf),T=u((!0).valueOf),k=R&&u(R.prototype.valueOf),P=u(/./.exec),j=u("".charAt),C=u("".charCodeAt),N=u("".replace),D=u("".slice),U=u([].push),_=u([].pop),L=u(1.1.toString),B=/[\uD800-\uDFFF]/g,z=/^[\uD800-\uDBFF]$/,W=/^[\uDC00-\uDFFF]$/,V=/^\d+$/,H=x(),K=x(),G=x(),q=H.length,J=K.length,$=!S||c(function(){var t=i("Symbol")("stringify detection");return"[null]"!==O([t])||"{}"!==O({a:t})||"{}"!==O(Object(t))}),Y=c(function(){return'"\\udf06\\ud834"'!==O("\udf06\ud834")||'"\\udead"'!==O("\udead")}),X=E?i("JSON","isRawJSON"):p,Q=$?function(t,r,e){return O(t,function(t,e){var n=a(r,this,t,e);if(!g(n))return n},e)}:O,fixIllFormedJSON=function(t,r,e){var n=j(e,r-1),o=j(e,r+1);return P(z,t)&&!P(W,o)||P(W,t)&&!P(z,n)?"\\u"+L(C(t,0),16):t},hasInternalSlot=function(t,r){try{return t(r),!0}catch(e){return!1}},isSerializedAsObject=function(t){if(!l(t)||s(t)||f(t))return!1;try{return!function(t){var r=v(t);return"Number"===r&&hasInternalSlot(d,t)||"String"===r&&hasInternalSlot(M,t)||"Boolean"===r&&hasInternalSlot(T,t)||!!k&&"BigInt"===r&&hasInternalSlot(k,t)}(t)}catch(r){return!0}},createElementHolder=function(t,r){return{toJSON:function(){var e,n=t[r];return(l(n)||"bigint"==typeof n)&&s(e=n.toJSON)&&(n=a(e,n,r)),n}}};O&&o({target:"JSON",stat:!0,arity:3,forced:$||Y||!E},{stringify:function stringify(r,e,n){var o,i,u,c,l,p,g,d=s(e)?e:t,x=d?t:function(t){var r,e,n,o,i,a;if(f(t)){for(r=t.length,e=[],n=h(null),o=0;o<r;o++){if("string"==typeof(i=t[o]))a=i;else{if("number"!=typeof i&&"Number"!==v(i)&&"String"!==v(i))continue;a=b(i)}m(n,a)||(n[a]=!0,U(e,a))}return e}}(e),S=x&&function(t){for(var r=0,e=t.length;r<e;r++)if(P(V,t[r]))return K;return""}(x),O=[],R=[],M=[],T=!1,k=!0,C=Q(r,function(t,r){if(t=A(t),x){if(t===G)return _(R),void(o=_(M));if(k)k=!1;else if(this!==o&&!f(this)&&!y(x,t))return}else d&&(r=a(d,this,t,r));if(X(r))return E?r:(T=!0,H+(U(O,r.rawJSON)-1));if(x&&isSerializedAsObject(r)){if(y(R,r))throw new I("Converting circular structure to JSON");var e=function(t,r,e){var n,o,i,a=h(null);for(n=0,o=r.length;n<o;n++)a[e+(i=r[n])]=createElementHolder(t,i);return a[G]=null,a}(r,x,S);return U(R,r),U(M,o),o=e,S&&(T=!0),e}return r},n);if("string"!=typeof C)return C;if(Y&&(C=N(C,B,fixIllFormedJSON)),!T)return C;for(i="",u=C.length,c=0;c<u;c++)'"'===(l=j(C,c))?(p=w(C,++c).end-1,g=D(C,c,p),D(g,0,q)===H?i+=O[D(g,q)]:D(g,0,J)===K?i+='"'+D(g,J)+'"':i+='"'+g+'"',c=p):i+=l;return i}})},function(t,r,e){var n=e(20),o=e(51).get;t.exports=function isRawJSON(t){if(!n(t))return!1;var r=o(t);return!!r&&"RawJSON"===r.type}},function(t,r,e){var n=e(14);t.exports=n(1.1.valueOf)},function(t,r,e){var n=e(14),o=e(38),i=SyntaxError,a=parseInt,u=String.fromCharCode,c=n("".charAt),f=n("".slice),s=n(/./.exec),l={'\\"':'"',"\\\\":"\\","\\/":"/","\\b":"\b","\\f":"\f","\\n":"\n","\\r":"\r","\\t":"\t"},h=/^[\da-f]{4}$/i,p=/^[\u0000-\u001F]$/;t.exports=function(t,r){for(var e,n,g,v=!0,d="";r<t.length;)if("\\"===(e=c(t,r)))if(n=f(t,r,r+2),o(l,n))d+=l[n],r+=2;else{if("\\u"!==n)throw new i('Unknown escape sequence: "'+n+'"');if(g=f(t,r+=2,r+4),!s(h,g))throw new i("Bad Unicode escape at: "+r);d+=u(a(g,16)),r+=4}else{if('"'===e){v=!1,r++;break}if(s(p,e))throw new i("Bad control character in string literal at: "+r);d+=e,r++}if(v)throw new i("Unterminated string at: "+r);return{value:d,end:r}}},function(t,r,e){var n=e(7);t.exports=!n(function(){var t="9007199254740993",r=JSON.rawJSON(t);return!JSON.isRawJSON(r)||JSON.stringify(r)!==t})},function(t,r,e){var n=e(3),o=e(26),i=e(7),a=e(66),u=e(39);n({target:"Object",stat:!0,forced:!o||i(function(){a.f(1)})},{getOwnPropertySymbols:function getOwnPropertySymbols(t){var r=a.f;return r?r(u(t)):[]}})},function(r,e,n){var o,i,a,u,c,f,s,l,h,p=n(3),g=n(6),v=n(4),d=n(8),y=n(14),m=n(38),b=n(21),w=n(24),x=n(68),S=n(77),E=n(55),A=v.Symbol,I=A&&A.prototype;!g||!b(A)||"description"in I&&A().description===t||(o={},i=function Symbol(){var r=arguments.length<1||arguments[0]===t?t:x(arguments[0]),e=w(I,this)?new A(r):r===t?A():A(r);return""===r&&(o[e]=!0),e},E(i,A),a=i["for"],i["for"]={"for":function(t){var r=x(t),e=d(a,this,r);return""===r&&(o[e]=!0),e}}["for"],i.prototype=I,I.constructor=i,u="Symbol(description detection)"===String(A("description detection")),c=y(I.valueOf),f=y(I.toString),s=/^Symbol\((.*)\)[^)]+$/,l=y("".replace),h=y("".slice),S(I,"description",{configurable:!0,get:function description(){var r,e,n=c(this);return m(o,n)?"":(r=f(n),""===(e=u?h(r,7,-1):l(r,s,"$1"))?t:e)}}),p({global:!0,constructor:!0,forced:!0},{Symbol:i}))},function(t,r,e){var n,o=e(4),i=e(79),a=e(44).f,u=e(5).f,c=o.Symbol;i("asyncDispose"),c&&(n=u(c,"asyncDispose")).enumerable&&n.configurable&&n.writable&&a(c,"asyncDispose",{value:n.value,enumerable:!1,configurable:!1,writable:!1})},function(t,r,e){e(79)("asyncIterator")},function(t,r,e){var n,o=e(4),i=e(79),a=e(44).f,u=e(5).f,c=o.Symbol;i("dispose"),c&&(n=u(c,"dispose")).enumerable&&n.configurable&&n.writable&&a(c,"dispose",{value:n.value,enumerable:!1,configurable:!1,writable:!1})},function(t,r,e){e(79)("hasInstance")},function(t,r,e){e(79)("isConcatSpreadable")},function(t,r,e){e(79)("iterator")},function(t,r,e){e(79)("match")},function(t,r,e){e(79)("matchAll")},function(t,r,e){e(79)("replace")},function(t,r,e){e(79)("search")},function(t,r,e){e(79)("species")},function(t,r,e){e(79)("split")},function(t,r,e){var n=e(79),o=e(81);n("toPrimitive"),o()},function(t,r,e){var n=e(23),o=e(79),i=e(82);o("toStringTag"),i(n("Symbol"),"Symbol")},function(t,r,e){e(79)("unscopables")},function(t,r,e){var n=e(3),o=e(4),i=e(117),a=e(118),u="WebAssembly",c=o[u],f=7!==new Error("e",{cause:7}).cause,exportGlobalErrorCauseWrapper=function(t,r){var e={};e[t]=a(t,r,f),n({global:!0,constructor:!0,arity:1,forced:f},e)},exportWebAssemblyErrorCauseWrapper=function(t,r){if(c&&c[t]){var e={};e[t]=a(u+"."+t,r,f),n({target:u,stat:!0,constructor:!0,arity:1,forced:f},e)}};exportGlobalErrorCauseWrapper("Error",function(t){return function Error(r){return i(t,this,arguments)}}),exportGlobalErrorCauseWrapper("EvalError",function(t){return function EvalError(r){return i(t,this,arguments)}}),exportGlobalErrorCauseWrapper("RangeError",function(t){return function RangeError(r){return i(t,this,arguments)}}),exportGlobalErrorCauseWrapper("ReferenceError",function(t){return function ReferenceError(r){return i(t,this,arguments)}}),exportGlobalErrorCauseWrapper("SyntaxError",function(t){return function SyntaxError(r){return i(t,this,arguments)}}),exportGlobalErrorCauseWrapper("TypeError",function(t){return function TypeError(r){return i(t,this,arguments)}}),exportGlobalErrorCauseWrapper("URIError",function(t){return function URIError(r){return i(t,this,arguments)}}),exportWebAssemblyErrorCauseWrapper("CompileError",function(t){return function CompileError(r){return i(t,this,arguments)}}),exportWebAssemblyErrorCauseWrapper("LinkError",function(t){return function LinkError(r){return i(t,this,arguments)}}),exportWebAssemblyErrorCauseWrapper("RuntimeError",function(t){return function RuntimeError(r){return i(t,this,arguments)}})},function(t,r,e){var n=e(9),o=Function.prototype,i=o.apply,a=o.call;t.exports="object"==typeof Reflect&&Reflect.apply||(n?a.bind(i):function(){return a.apply(i,arguments)})},function(r,e,n){var o=n(23),i=n(38),a=n(43),u=n(24),c=n(119),f=n(55),s=n(123),l=n(124),h=n(125),p=n(126),g=n(127),v=n(6),d=n(36);r.exports=function(r,e,n,y){var m,b,w,x="stackTraceLimit",S=y?2:1,E=r.split("."),A=E[E.length-1],I=o.apply(null,E);if(I){if(m=I.prototype,!d&&i(m,"cause")&&delete m.cause,!n)return I;if(b=o("Error"),w=e(function(r,e){var n=h(y?e:r,t),o=y?new I(r):new I;return n!==t&&a(o,"message",n),g(o,w,o.stack,2),this&&u(m,this)&&l(o,this,w),arguments.length>S&&p(o,arguments[S]),o}),w.prototype=m,"Error"!==A?c?c(w,b):f(w,b,{name:!0}):v&&x in I&&(s(w,I,x),s(w,I,"prepareStackTrace")),f(w,I),!d)try{m.name!==A&&a(m,"name",A),m.constructor=w}catch(O){}return w}}},function(r,e,n){var o=n(120),i=n(20),a=n(16),u=n(121)
;r.exports=Object.setPrototypeOf||("__proto__"in{}?function(){var t,r=!1,e={};try{(t=o(Object.prototype,"__proto__","set"))(e,[]),r=e instanceof Array}catch(n){}return function setPrototypeOf(e,n){return a(e),u(n),i(e)?(r?t(e,n):e.__proto__=n,e):e}}():t)},function(t,r,e){var n=e(14),o=e(30);t.exports=function(t,r,e){try{return n(o(Object.getOwnPropertyDescriptor(t,r)[e]))}catch(i){}}},function(t,r,e){var n=e(122),o=String,i=TypeError;t.exports=function(t){if(n(t))return t;throw new i("Can't set "+o(t)+" as a prototype")}},function(t,r,e){var n=e(20);t.exports=function(t){return n(t)||null===t}},function(t,r,e){var n=e(44).f;t.exports=function(t,r,e){e in t||n(t,e,{configurable:!0,get:function(){return r[e]},set:function(t){r[e]=t}})}},function(t,r,e){var n=e(21),o=e(20),i=e(119);t.exports=function(t,r,e){var a,u;return i&&n(a=r.constructor)&&a!==e&&o(u=a.prototype)&&u!==e.prototype&&i(t,u),t}},function(r,e,n){var o=n(68);r.exports=function(r,e){return r===t?arguments.length<2?"":e:o(r)}},function(t,r,e){var n=e(20),o=e(43);t.exports=function(t,r){n(r)&&"cause"in r&&o(t,"cause",r.cause)}},function(t,r,e){var n=e(43),o=e(128),i=e(129),a=Error.captureStackTrace;t.exports=function(t,r,e,u){i&&(a?a(t,r):n(t,"stack",o(e,u)))}},function(t,r,e){var n=e(14),o=Error,i=n("".replace),a=String(new o("zxcasd").stack),u=/\n\s*at [^:]*:[^\n]*/,c=u.test(a);t.exports=function(t,r){if(c&&"string"==typeof t&&!o.prepareStackTrace)for(;r--;)t=i(t,u,"");return t}},function(t,r,e){var n=e(7),o=e(11);t.exports=!n(function(){var t=new Error("a");return!("stack"in t)||(Object.defineProperty(t,"stack",o(1,7)),7!==t.stack)})},function(t,r,e){var n=e(3),o=e(23),i=e(20),a=e(69),u=e(7),c="Error",f="DOMException",s=Object.setPrototypeOf||{}.__proto__,l=o(f),h=Error,p=h.isError;n({target:"Error",stat:!0,sham:!0,forced:!p||!s||u(function(){return l&&!p(new l(f))||!p(new h(c,{cause:function(){}}))||p(o("Object","create")(h.prototype))})},{isError:function isError(t){if(!i(t))return!1;var r=a(t);return r===c||r===f}})},function(t,r,e){var n=e(47),o=e(132),i=Error.prototype;i.toString!==o&&n(i,"toString",o)},function(t,r,e){var n=e(6),o=e(7),i=e(46),a=e(125),u=Error.prototype.toString,c=o(function(){if(n){var t=Object.create(Object.defineProperty({},"name",{get:function(){return this===t}}));if("true"!==u.call(t))return!0}return"2: 1"!==u.call({message:1,name:2})||"Error"!==u.call({})});t.exports=c?function toString(){var t=i(this),r=a(t.name,"Error"),e=a(t.message);return r?e?r+": "+e:r:e}:u},function(t,r,e){e(134)},function(r,e,n){var o,i=n(3),a=n(24),u=n(135),c=n(119),f=n(55),s=n(71),l=n(43),h=n(11),p=n(126),g=n(127),v=n(137),d=n(125),y=n(33)("toStringTag"),m=Error,b=[].push,w=function AggregateError(r,e){var n,i,f=a(o,this);return c?n=c(new m,f?u(this):o):(n=f?this:s(o),l(n,y,"Error")),e!==t&&l(n,"message",d(e)),g(n,w,n.stack,1),arguments.length>2&&p(n,arguments[2]),v(r,b,{that:i=[]}),l(n,"errors",i),n};c?c(w,m):f(w,m,{name:!0}),o=w.prototype=s(m.prototype,{constructor:h(1,w),message:h(1,""),name:h(1,"AggregateError")}),i({global:!0,constructor:!0,arity:2},{AggregateError:w})},function(t,r,e){var n=e(38),o=e(21),i=e(39),a=e(53),u=e(136),c=a("IE_PROTO"),f=Object,s=f.prototype;t.exports=u?f.getPrototypeOf:function(t){var r,e=i(t);return n(e,c)?e[c]:o(r=e.constructor)&&e instanceof r?r.prototype:e instanceof f?s:null}},function(t,r,e){var n=e(7);t.exports=!n(function(){function F(){}return F.prototype.constructor=null,Object.getPrototypeOf(new F)!==F.prototype})},function(r,e,n){var o=n(84),i=n(8),a=n(46),u=n(31),c=n(138),f=n(63),s=n(24),l=n(140),h=n(141),p=n(142),g=TypeError,Result=function(t,r){this.stopped=t,this.result=r},v=Result.prototype;r.exports=function(r,e,n){var d,y,m,b,w,x,S,E,A=!(!n||!n.AS_ENTRIES),I=!(!n||!n.IS_RECORD),O=!(!n||!n.IS_ITERATOR),R=!(!n||!n.INTERRUPTED),M=o(e,n&&n.that),stop=function(r){var e=d;return d=t,e&&p(e,"normal"),new Result(!0,r)},callFn=function(t){return A?(a(t),R?M(t[0],t[1],stop):M(t[0],t[1])):R?M(t,stop):M(t)};if(I)d=r.iterator;else if(O)d=r;else{if(!(y=h(r)))throw new g(u(r)+" is not iterable");if(c(y)){for(m=0,b=f(r);b>m;m++)if((w=callFn(r[m]))&&s(v,w))return w;return new Result(!1)}d=l(r,y)}for(x=I?r.next:d.next;!(S=i(x,d)).done;){E=S.value;try{w=callFn(E)}catch(T){if(!d)throw T;p(d,"throw",T)}if("object"==typeof w&&w&&s(v,w))return w}return new Result(!1)}},function(r,e,n){var o=n(33),i=n(139),a=o("iterator"),u=Array.prototype;r.exports=function(r){return r!==t&&(i.Array===r||u[a]===r)}},function(t,r,e){t.exports=Object.create?Object.create(null):{}},function(t,r,e){var n=e(8),o=e(21),i=e(46),a=e(31),u=e(141),c=TypeError;t.exports=function(t,r){var e=arguments.length<2?u(t):r;if(o(e))return i(n(e,t));throw new c(a(t)+" is not iterable")}},function(r,e,n){var o=n(15),i=n(17),a=n(29),u=n(33)("iterator"),c=Array.prototype;r.exports=function(r){if(!i(r))return a(r,u)||a(r,"@@iterator")||("Arguments"===o(r)?c[u]:t)}},function(t,r,e){var n=e(8),o=e(46),i=e(29);t.exports=function(t,r,e){var a,u;o(t);try{if(!(a=i(t,"return"))){if("throw"===r)throw e;return e}a=n(a,t)}catch(c){u=!0,a=c}if("throw"===r)throw e;if(u)throw a;return o(a),e}},function(t,r,e){var n=e(3),o=e(23),i=e(117),a=e(7),u=e(118),c="AggregateError",f=o(c),s=!a(function(){return 1!==f([1]).errors[0]})&&a(function(){return 7!==f([1],c,{cause:7}).cause});n({global:!0,constructor:!0,arity:2,forced:s},{AggregateError:u(c,function(t){return function AggregateError(r,e){return i(t,this,arguments)}},s,!0)})},function(r,e,n){var o,i=n(3),a=n(4),u=n(24),c=n(135),f=n(119),s=n(55),l=n(71),h=n(43),p=n(11),g=n(127),v=n(125),d=n(33),y=n(7),m=n(36),b=a.SuppressedError,w=d("toStringTag"),x=Error,S=!!b&&3!==b.length,E=!!b&&y(function(){return 4===new b(1,2,3,{cause:4}).cause}),A=S||E,I=function SuppressedError(r,e,n){var i,a=u(o,this);return f?i=!A||a&&c(this)!==o?f(new x,a?c(this):o):new b:(i=a?this:l(o),h(i,w,"Error")),n!==t&&h(i,"message",v(n)),g(i,I,i.stack,1),h(i,"error",r),h(i,"suppressed",e),i};f?f(I,x):s(I,x,{name:!0}),o=I.prototype=A?b.prototype:l(x.prototype,{constructor:p(1,I),message:p(1,""),name:p(1,"SuppressedError")}),A&&!m&&(o.constructor=I),i({global:!0,constructor:!0,arity:3,forced:A},{SuppressedError:I})},function(r,e,n){var o=n(3),i=n(39),a=n(63),u=n(61),c=n(146);o({target:"Array",proto:!0},{at:function at(r){var e=i(this),n=a(e),o=u(r),c=o>=0?o:n+o;return c<0||c>=n?t:e[c]}}),c("at")},function(r,e,n){var o=n(33),i=n(71),a=n(44).f,u=o("unscopables"),c=Array.prototype;c[u]===t&&a(c,u,{configurable:!0,value:i(null)}),r.exports=function(t){c[u][t]=!0}},function(r,e,n){var o=n(3),i=n(7),a=n(88),u=n(20),c=n(39),f=n(63),s=n(148),l=n(90),h=n(149),p=n(86),g=n(150),v=n(33),d=n(27),y=v("isConcatSpreadable"),m=d>=51||!i(function(){var t=[];return t[y]=!1,t.concat()[0]!==t}),isConcatSpreadable=function(r){if(!u(r))return!1;var e=r[y];return e!==t?!!e:a(r)};o({target:"Array",proto:!0,arity:1,forced:!m||!g("concat")},{concat:function concat(t){var r,e,n,o,i,a=c(this),u=p(a,0),g=0;for(r=-1,n=arguments.length;r<n;r++)if(isConcatSpreadable(i=-1===r?a:arguments[r]))for(o=f(i),s(g+o),e=0;e<o;e++,g++)e in i&&l(u,g,i[e]);else s(g+1),l(u,g++,i);return h(u,g),u}})},function(t,r,e){var n=TypeError;t.exports=function(t){if(t>9007199254740991)throw new n("Maximum allowed index exceeded");return t}},function(r,e,n){var o=n(6),i=n(88),a=TypeError,u=Object.getOwnPropertyDescriptor,c=o&&!function(){if(this!==t)return!0;try{Object.defineProperty([],"length",{writable:!1}).length=1}catch(r){return r instanceof TypeError}}();r.exports=c?function(t,r){if(i(t)&&!u(t,"length").writable)throw new a("Cannot set read only .length");return t.length=r}:function(t,r){return t.length=r}},function(t,r,e){var n=e(7),o=e(33),i=e(27),a=o("species");t.exports=function(t){return i>=51||!n(function(){var r=[];return(r.constructor={})[a]=function(){return{foo:1}},1!==r[t](Boolean).foo})}},function(t,r,e){var n=e(3),o=e(152),i=e(146);n({target:"Array",proto:!0},{copyWithin:o}),i("copyWithin")},function(r,e,n){var o=n(39),i=n(60),a=n(63),u=n(153),c=Math.min;r.exports=[].copyWithin||function copyWithin(r,e){var n=o(this),f=a(n),s=i(r,f),l=i(e,f),h=arguments.length>2?arguments[2]:t,p=c((h===t?f:i(h,f))-l,f-s),g=1;for(l<s&&s<l+p&&(g=-1,l+=p-1,s+=p-1);p-- >0;)l in n?n[s]=n[l]:u(n,s),s+=g,l+=g;return n}},function(t,r,e){var n=e(31),o=TypeError;t.exports=function(t,r){if(!delete t[r])throw new o("Cannot delete property "+n(r)+" of "+n(t))}},function(r,e,n){var o=n(3),i=n(83).every;o({target:"Array",proto:!0,forced:!n(155)("every")},{every:function every(r){return i(this,r,arguments.length>1?arguments[1]:t)}})},function(t,r,e){var n=e(7);t.exports=function(t,r){var e=[][t];return!!e&&n(function(){e.call(null,r||function(){return 1},1)})}},function(t,r,e){var n=e(3),o=e(157),i=e(146);n({target:"Array",proto:!0},{fill:o}),i("fill")},function(r,e,n){var o=n(39),i=n(60),a=n(63);r.exports=[].fill||function fill(r){for(var e=o(this),n=a(e),u=arguments.length,c=i(u>1?arguments[1]:t,n),f=u>2?arguments[2]:t,s=f===t?n:i(f,n);s>c;)e[c++]=r;return e}},function(r,e,n){var o=n(3),i=n(83).filter;o({target:"Array",proto:!0,forced:!n(150)("filter")},{filter:function filter(r){return i(this,r,arguments.length>1?arguments[1]:t)}})},function(r,e,n){var o=n(3),i=n(83).find,a=n(146),u="find",c=!0;u in[]&&Array(1)[u](function(){c=!1}),o({target:"Array",proto:!0,forced:c},{find:function find(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),a(u)},function(r,e,n){var o=n(3),i=n(83).findIndex,a=n(146),u="findIndex",c=!0;u in[]&&Array(1)[u](function(){c=!1}),o({target:"Array",proto:!0,forced:c},{findIndex:function findIndex(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),a(u)},function(r,e,n){var o=n(3),i=n(162).findLast,a=n(146);o({target:"Array",proto:!0},{findLast:function findLast(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),a("findLast")},function(r,e,n){var o=n(84),i=n(13),a=n(39),u=n(63),createMethod=function(r){var e=1===r;return function(n,c,f){for(var s,l=a(n),h=i(l),p=u(h),g=o(c,f);p-- >0;)if(g(s=h[p],p,l))switch(r){case 0:return s;case 1:return p}return e?-1:t}};r.exports={findLast:createMethod(0),findLastIndex:createMethod(1)}},function(r,e,n){var o=n(3),i=n(162).findLastIndex,a=n(146);o({target:"Array",proto:!0},{findLastIndex:function findLastIndex(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),a("findLastIndex")},function(r,e,n){var o=n(3),i=n(165),a=n(39),u=n(63),c=n(61),f=n(86);o({target:"Array",proto:!0},{flat:function flat(){var r=arguments.length?arguments[0]:t,e=a(this),n=u(e),o=r===t?1:c(r),s=f(e,0);return i(s,e,e,n,0,o),s}})},function(t,r,e){var n=e(88),o=e(63),i=e(148),a=e(84),u=e(90),flattenIntoArray=function(t,r,e,c,f,s,l,h){for(var p,g,v=f,d=0,y=!!l&&a(l,h);d<c;)d in e&&(p=y?y(e[d],d,r):e[d],s>0&&n(p)?(g=o(p),v=flattenIntoArray(t,r,p,g,v,s-1)-1):(i(v+1),u(t,v,p)),v++),d++;return v};t.exports=flattenIntoArray},function(r,e,n){var o=n(3),i=n(165),a=n(30),u=n(39),c=n(63),f=n(86);o({target:"Array",proto:!0},{flatMap:function flatMap(r){var e,n=u(this),o=c(n);return a(r),e=f(n,0),i(e,n,n,o,0,1,r,arguments.length>1?arguments[1]:t),e}})},function(t,r,e){var n=e(3),o=e(168);n({target:"Array",proto:!0,forced:[].forEach!==o},{forEach:o})},function(r,e,n){var o=n(83).forEach,i=n(155)("forEach");r.exports=i?[].forEach:function forEach(r){return o(this,r,arguments.length>1?arguments[1]:t)}},function(t,r,e){var n=e(3),o=e(170);n({target:"Array",stat:!0,forced:!e(172)(function(t){Array.from(t)})},{from:o})},function(r,e,n){var o=n(84),i=n(8),a=n(39),u=n(171),c=n(138),f=n(89),s=n(63),l=n(90),h=n(149),p=n(140),g=n(141),v=n(142),d=n(148),y=Array;r.exports=function from(r){var e,n,m,b,w,x,S,E,A,I=f(this),O=arguments.length,R=O>1?arguments[1]:t,M=R!==t;if(M&&(R=o(R,O>2?arguments[2]:t)),e=a(r),m=0,!(n=g(e))||this===y&&c(n))for(b=s(e),w=I?new this(b):y(b);b>m;m++)A=M?R(e[m],m):e[m],l(w,m,A);else for(w=I?new this:[],E=(S=p(e,n)).next;!(x=i(E,S)).done;m++){try{d(m)}catch(T){v(S,"throw",T)}A=M?u(S,R,[x.value,m],!0):x.value;try{l(w,m,A)}catch(T){v(S,"throw",T)}}return h(w,m),w}},function(t,r,e){var n=e(46),o=e(142);t.exports=function(t,r,e,i){try{return i?r(n(e)[0],e[1]):r(e)}catch(a){o(t,"throw",a)}}},function(t,r,e){var n,o,i=e(33)("iterator"),a=!1;try{n=0,(o={next:function(){return{done:!!n++}},"return":function(){a=!0}})[i]=function(){return this},Array.from(o,function(){throw 2})}catch(u){}t.exports=function(t,r){var e,n;try{if(!r&&!a)return!1}catch(u){return!1}e=!1;try{(n={})[i]=function(){return{next:function(){return{done:e=!0}}}},t(n)}catch(u){}return e}},function(r,e,n){var o=n(3),i=n(59).includes,a=n(7),u=n(146),c=a(function(){return!Array(1).includes()}),f=a(function(){return[,1].includes(t,1)});o({target:"Array",proto:!0,forced:c||f},{includes:function includes(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),u("includes")},function(r,e,n){var o=n(3),i=n(85),a=n(59).indexOf,u=n(155),c=i([].indexOf),f=!!c&&1/c([1],1,-0)<0;o({target:"Array",proto:!0,forced:f||!u("indexOf")},{indexOf:function indexOf(r){var e=arguments.length>1?arguments[1]:t;return f?c(this,r,e)||0:a(this,r,e)}})},function(t,r,e){e(3)({target:"Array",stat:!0},{isArray:e(88)})},function(r,e,n){var o,i=n(12),a=n(146),u=n(139),c=n(51),f=n(44).f,s=n(177),l=n(180),h=n(36),p=n(6),g="Array Iterator",v=c.set,d=c.getterFor(g);if(r.exports=s(Array,"Array",function(t,r){v(this,{type:g,target:i(t),index:0,kind:r})},function(){var r=d(this),e=r.target,n=r.index++;if(!e||n>=e.length)return r.target=null,l(t,!0);switch(r.kind){case"keys":return l(n,!1);case"values":return l(e[n],!1)}return l([n,e[n]],!1)},"values"),o=u.Arguments=u.Array,a("keys"),a("values"),a("entries"),!h&&p&&"values"!==o.name)try{f(o,"name",{value:"values"})}catch(y){}},function(t,r,e){var n=e(3),o=e(8),i=e(36),a=e(49),u=e(21),c=e(178),f=e(135),s=e(119),l=e(82),h=e(43),p=e(47),g=e(33),v=e(139),d=e(179),y=a.PROPER,m=a.CONFIGURABLE,b=d.IteratorPrototype,w=d.BUGGY_SAFARI_ITERATORS,x=g("iterator"),S="keys",E="values",A="entries",returnThis=function(){return this};t.exports=function(t,r,e,a,g,d,I){var O,R,M,T,k,P,j,C,N,D;if(c(e,r,a),O=function(t){if(t===g&&P)return P;if(!w&&t&&t in T)return T[t];switch(t){case S:return function keys(){return new e(this,t)};case E:return function values(){return new e(this,t)};case A:return function entries(){return new e(this,t)}}return function(){return new e(this)}},R=r+" Iterator",M=!1,k=(T=t.prototype)[x]||T["@@iterator"]||g&&T[g],P=!w&&k||O(g),(j="Array"===r&&T.entries||k)&&(C=f(j.call(new t)))!==Object.prototype&&C.next&&(i||f(C)===b||(s?s(C,b):u(C[x])||p(C,x,returnThis)),l(C,R,!0,!0),i&&(v[R]=returnThis)),y&&g===E&&k&&k.name!==E&&(!i&&m?h(T,"name",E):(M=!0,P=function values(){return o(k,this)})),g)if(N={values:O(E),keys:d?P:O(S),entries:O(A)},I)for(D in N)(w||M||!(D in T))&&p(T,D,N[D]);else n({target:r,proto:!0,forced:w||M},N);return i&&!I||T[x]===P||p(T,x,P,{name:g}),v[r]=P,N}},function(t,r,e){var n=e(179).IteratorPrototype,o=e(71),i=e(11),a=e(82),u=e(139),returnThis=function(){return this};t.exports=function(t,r,e,c){var f=r+" Iterator";return t.prototype=o(n,{next:i(+!c,e)}),a(t,f,!1,!0),u[f]=returnThis,t}},function(t,r,e){var n,o,i,a=e(7),u=e(21),c=e(20),f=e(71),s=e(135),l=e(47),h=e(33),p=e(36),g=h("iterator"),v=!1;[].keys&&("next"in(i=[].keys())?(o=s(s(i)))!==Object.prototype&&(n=o):v=!0),!c(n)||a(function(){var t={};return n[g].call(t)!==t})?n={}:p&&(n=f(n)),u(n[g])||l(n,g,function(){return this}),t.exports={IteratorPrototype:n,BUGGY_SAFARI_ITERATORS:v}},function(t,r,e){t.exports=function(t,r){return{value:t,done:r}}},function(r,e,n){var o=n(3),i=n(14),a=n(13),u=n(12),c=n(155),f=i([].join);o({target:"Array",proto:!0,forced:a!==Object||!c("join",",")},{join:function join(r){return f(u(this),r===t?",":r)}})},function(t,r,e){var n=e(3),o=e(183);n({target:"Array",proto:!0,forced:o!==[].lastIndexOf},{lastIndexOf:o})},function(t,r,e){var n=e(117),o=e(12),i=e(61),a=e(63),u=e(155),c=Math.min,f=[].lastIndexOf,s=!!f&&1/[1].lastIndexOf(1,-0)<0,l=u("lastIndexOf");t.exports=s||!l?function lastIndexOf(t){var r,e,u;if(s)return n(f,this,arguments)||0;if(r=o(this),0===(e=a(r)))return-1;for(u=e-1,arguments.length>1&&(u=c(u,i(arguments[1]))),u<0&&(u=e+u);u>=0;u--)if(u in r&&r[u]===t)return u||0;return-1}:f},function(r,e,n){var o=n(3),i=n(83).map;o({target:"Array",proto:!0,forced:!n(150)("map")},{map:function map(r){return i(this,r,arguments.length>1?arguments[1]:t)}})},function(t,r,e){var n=e(3),o=e(7),i=e(89),a=e(90),u=e(149),c=Array;n({target:"Array",stat:!0,forced:o(function(){function F(){}return!(c.of.call(F)instanceof F)})},{of:function of(){for(var t=0,r=arguments.length,e=new(i(this)?this:c)(r);r>t;)a(e,t,arguments[t++]);return u(e,r),e}})},function(t,r,e){var n=e(3),o=e(39),i=e(63),a=e(149),u=e(148);n({target:"Array",proto:!0,arity:1,forced:e(7)(function(){return 4294967297!==[].push.call({length:4294967296},1)})||!function(){try{Object.defineProperty([],"length",{writable:!1}).push()}catch(t){return t instanceof TypeError}}()},{push:function push(t){var r,e=o(this),n=i(e),c=arguments.length;for(u(n+c),r=0;r<c;r++)e[n]=arguments[r],n++;return a(e,n),n}})},function(r,e,n){var o=n(3),i=n(188).left,a=n(155),u=n(27);o({target:"Array",proto:!0,forced:!n(189)&&u>79&&u<83||!a("reduce")},{reduce:function reduce(r){var e=arguments.length;return i(this,r,e,e>1?arguments[1]:t)}})},function(t,r,e){var n=e(30),o=e(39),i=e(13),a=e(63),u=TypeError,c="Reduce of empty array with no initial value",createMethod=function(t){return function(r,e,f,s){var l,h,p=o(r),g=i(p),v=a(p);if(n(e),0===v&&f<2)throw new u(c);if(l=t?v-1:0,h=t?-1:1,f<2)for(;;){if(l in g){s=g[l],l+=h;break}if(l+=h,t?l<0:v<=l)throw new u(c)}for(;t?l>=0:v>l;l+=h)l in g&&(s=e(s,g[l],l,p));return s}};t.exports={left:createMethod(!1),right:createMethod(!0)}},function(t,r,e){var n=e(190);t.exports="NODE"===n},function(t,r,e){var n=e(4),o=e(28),i=e(15),userAgentStartsWith=function(t){return o.slice(0,t.length)===t};t.exports=userAgentStartsWith("Bun/")?"BUN":userAgentStartsWith("Cloudflare-Workers")?"CLOUDFLARE":userAgentStartsWith("Deno/")?"DENO":userAgentStartsWith("Node.js/")?"NODE":n.Bun&&"string"==typeof Bun.version?"BUN":n.Deno&&"object"==typeof Deno.version?"DENO":"process"===i(n.process)?"NODE":n.window&&n.document?"BROWSER":"REST"},function(r,e,n){var o=n(3),i=n(188).right,a=n(155),u=n(27);o({target:"Array",proto:!0,forced:!n(189)&&u>79&&u<83||!a("reduceRight")},{reduceRight:function reduceRight(r){return i(this,r,arguments.length,arguments.length>1?arguments[1]:t)}})},function(t,r,e){var n=e(3),o=e(14),i=e(88),a=o([].reverse),u=[1,2];n({target:"Array",proto:!0,forced:String(u)===String(u.reverse())},{reverse:function reverse(){return i(this)&&(this.length=this.length),a(this)}})},function(r,e,n){var o=n(3),i=n(88),a=n(89),u=n(20),c=n(60),f=n(63),s=n(12),l=n(90),h=n(149),p=n(33),g=n(150),v=n(76),d=g("slice"),y=p("species"),m=Array,b=Math.max;o({target:"Array",proto:!0,forced:!d},{slice:function slice(r,e){var n,o,p,g=s(this),d=f(g),w=c(r,d),x=c(e===t?d:e,d);if(i(g)&&((a(n=g.constructor)&&(n===m||i(n.prototype))||u(n)&&null===(n=n[y]))&&(n=t),n===m||n===t))return v(g,w,x);for(o=new(n===t?m:n)(b(x-w,0)),p=0;w<x;w++,p++)w in g&&l(o,p,g[w]);return h(o,p),o}})},function(r,e,n){var o=n(3),i=n(83).some;o({target:"Array",proto:!0,forced:!n(155)("some")},{some:function some(r){return i(this,r,arguments.length>1?arguments[1]:t)}})},function(r,e,n){var o=n(3),i=n(14),a=n(30),u=n(39),c=n(63),f=n(153),s=n(68),l=n(7),h=n(196),p=n(155),g=n(197),v=n(198),d=n(27),y=n(199),m=[],b=i(m.sort),w=i(m.push),x=l(function(){m.sort(t)}),S=l(function(){m.sort(null)}),E=p("sort"),A=!l(function(){var t,r,e,n,o;if(d)return d<70;if(!(g&&g>3)){if(v)return!0;if(y)return y<603;for(t="",r=65;r<76;r++){switch(e=String.fromCharCode(r),r){case 66:case 69:case 70:case 72:n=3;break;case 68:case 71:n=4;break;default:n=2}for(o=0;o<47;o++)m.push({k:e+o,v:n})}for(m.sort(function(t,r){return r.v-t.v}),o=0;o<m.length;o++)e=m[o].k.charAt(0),t.charAt(t.length-1)!==e&&(t+=e);return"DGBEFHACIJK"!==t}});o({target:"Array",proto:!0,forced:x||!S||!E||!A},{sort:function sort(r){var e,n,o,i,l;if(r!==t&&a(r),e=u(this),A)return r===t?b(e):b(e,r);for(n=[],o=c(e),l=0;l<o;l++)l in e&&w(n,e[l]);for(h(n,function(r){return function(e,n){var o,i;return n===t?-1:e===t?1:r!==t?+r(e,n)||0:(o=s(e))===(i=s(n))?0:o>i?1:-1}}(r)),i=c(n),l=0;l<i;)e[l]=n[l++];for(;l<o;)f(e,l++);return e}})},function(t,r,e){var n=e(76),o=Math.floor,sort=function(t,r){var e,i,a,u,c,f,s,l,h,p,g=t.length;if(g<8)for(e=1;e<g;){for(a=e,i=t[e];a&&r(t[a-1],i)>0;)t[a]=t[--a];a!==e++&&(t[a]=i)}else for(u=o(g/2),c=sort(n(t,0,u),r),f=sort(n(t,u),r),s=c.length,l=f.length,h=0,p=0;h<s||p<l;)t[h+p]=h<s&&p<l?r(c[h],f[p])<=0?c[h++]:f[p++]:h<s?c[h++]:f[p++];return t};t.exports=sort},function(t,r,e){var n=e(28).match(/firefox\/(\d+)/i);t.exports=!!n&&+n[1]},function(t,r,e){var n=e(28);t.exports=/MSIE|Trident/.test(n)},function(t,r,e){var n=e(28).match(/AppleWebKit\/(\d+)\./);t.exports=!!n&&+n[1]},function(t,r,e){e(201)("Array")},function(t,r,e){var n=e(23),o=e(77),i=e(33),a=e(6),u=i("species");t.exports=function(t){var r=n(t);a&&r&&!r[u]&&o(r,u,{configurable:!0,get:function(){return this}})}},function(t,r,e){var n=e(3),o=e(39),i=e(60),a=e(61),u=e(63),c=e(149),f=e(148),s=e(86),l=e(90),h=e(153),p=e(150)("splice"),g=Math.max,v=Math.min;n({target:"Array",proto:!0,forced:!p},{splice:function splice(t,r){var e,n,p,d,y,m,b=o(this),w=u(b),x=i(t,w),S=arguments.length;for(0===S?e=n=0:1===S?(e=0,n=w-x):(e=S-2,n=v(g(a(r),0),w-x)),f(w+e-n),p=s(b,n),d=0;d<n;d++)(y=x+d)in b&&l(p,d,b[y]);if(c(p,n),e<n){for(d=x;d<w-n;d++)m=d+e,(y=d+n)in b?b[m]=b[y]:h(b,m);for(d=w;d>w-n+e;d--)h(b,d-1)}else if(e>n)for(d=w-n;d>x;d--)m=d+e-1,(y=d+n-1)in b?b[m]=b[y]:h(b,m);for(d=0;d<e;d++)b[d+x]=arguments[d+2];return c(b,w-n+e),p}})},function(t,r,e){var n=e(3),o=e(63),i=e(12),a=e(90),u=e(146),c=Array;n({target:"Array",proto:!0},{toReversed:function toReversed(){for(var t=i(this),r=o(t),e=new c(r),n=0;n<r;n++)a(e,n,t[r-n-1]);return e}}),u("toReversed")},function(r,e,n){var o=n(3),i=n(14),a=n(30),u=n(12),c=n(205),f=n(206),s=n(146),l=Array,h=i(f("Array","sort"));o({target:"Array",proto:!0},{toSorted:function toSorted(r){var e,n;return r!==t&&a(r),e=u(this),n=c(l,e),h(n,r)}}),s("toSorted")},function(t,r,e){var n=e(63);t.exports=function(t,r,e){for(var o=0,i=arguments.length>2?e:n(r),a=new t(i);i>o;)a[o]=r[o++];return a}},function(t,r,e){var n=e(4);t.exports=function(t,r){var e=n[t],o=e&&e.prototype;return o&&o[r]}},function(t,r,e){var n=e(3),o=e(146),i=e(148),a=e(63),u=e(60),c=e(12),f=e(61),s=e(90),l=Array,h=Math.max,p=Math.min;n({target:"Array",proto:!0},{toSpliced:function toSpliced(t,r){var e,n,o,g,v=c(this),d=a(v),y=u(t,d),m=arguments.length,b=0;for(0===m?e=n=0:1===m?(e=0,n=d-y):(e=m-2,n=p(h(f(r),0),d-y)),o=i(d+e-n),g=l(o);b<y;b++)s(g,b,v[b]);for(;b<y+e;b++)s(g,b,arguments[b-y+2]);for(;b<o;b++)s(g,b,v[b+n-e]);return g}}),o("toSpliced")},function(t,r,e){e(146)("flat")},function(t,r,e){e(146)("flatMap")},function(t,r,e){var n=e(3),o=e(39),i=e(63),a=e(149),u=e(153),c=e(148);n({target:"Array",proto:!0,arity:1,forced:1!==[].unshift(0)||!function(){try{Object.defineProperty([],"length",{writable:!1}).unshift()}catch(t){return t instanceof TypeError}}()},{unshift:function unshift(t){var r,e,n,f=o(this),s=i(f),l=arguments.length;if(l){for(c(s+l),r=s;r--;)e=r+l,r in f?f[e]=f[r]:u(f,e);for(n=0;n<l;n++)f[n]=arguments[n]}return a(f,s+l)}})},function(t,r,e){var n=e(3),o=e(63),i=e(61),a=e(12),u=e(90),c=Array,f=RangeError;n({target:"Array",proto:!0,forced:function(){try{[]["with"]({valueOf:function(){throw 4}},null)}catch(t){return 4!==t}}()},{"with":function(t,r){var e,n,s=a(this),l=o(s),h=i(t),p=h<0?l+h:h;if(p>=l||p<0)throw new f("Incorrect index");for(e=new c(l),n=0;n<l;n++)u(e,n,n===p?r:s[n]);return e}})},function(t,r,e){var n=e(3),o=e(4),i=e(213),a=e(201),u="ArrayBuffer",c=i[u];n({global:!0,constructor:!0,forced:o[u]!==c},{ArrayBuffer:c}),a(u)},function(r,e,n){var o,i,a,u=n(4),c=n(14),f=n(6),s=n(214),l=n(49),h=n(43),p=n(77),g=n(215),v=n(7),d=n(216),y=n(61),m=n(217),b=n(218),w=n(222),x=n(135),S=n(119),E=n(157),A=n(76),I=n(124),O=n(55),R=n(82),M=n(51),T=l.PROPER,k=l.CONFIGURABLE,P="ArrayBuffer",j="DataView",C="prototype",N="Wrong index",D=M.getterFor(P),U=M.getterFor(j),_=M.set,L=u[P],B=L,z=B&&B[C],W=u[j],V=W&&W[C],H=Object.prototype,K=u.Array,G=u.RangeError,q=c(E),J=c([].reverse),$=w.pack,Y=w.unpack,packInt8=function(t){return[255&t]},packInt16=function(t){return[255&t,t>>8&255]},packInt32=function(t){return[255&t,t>>8&255,t>>16&255,t>>24&255]},unpackInt32=function(t){return t[3]<<24|t[2]<<16|t[1]<<8|t[0]},packFloat32=function(t){return $(b(t),23,4)},packFloat64=function(t){return $(t,52,8)},addGetter=function(t,r,e){p(t[C],r,{configurable:!0,get:function(){return e(this)[r]}})},get=function(t,r,e,n){var o,i,a=U(t),u=m(e),c=!!n;if(u+r>a.byteLength)throw new G(N);return i=A(a.bytes,o=u+a.byteOffset,o+r),c?i:J(i)},set=function(t,r,e,n,o,i){var a,u,c,f=U(t),s=m(e),l=n(+o),h=!!i;if(s+r>f.byteLength)throw new G(N);for(a=f.bytes,u=s+f.byteOffset,c=0;c<r;c++)a[u+c]=l[h?c:r-c-1]};s?(o=T&&L.name!==P,v(function(){L(1)})&&v(function(){new L(-1)})&&!v(function(){return new L,new L(1.5),new L(NaN),1!==L.length||o&&!k})?o&&k&&h(L,"name",P):((B=function ArrayBuffer(t){return d(this,z),I(new L(m(t)),this,B)})[C]=z,z.constructor=B,O(B,L)),S&&x(V)!==H&&S(V,H),i=new W(new B(2)),a=c(V.setInt8),i.setInt8(0,2147483648),i.setInt8(1,2147483649),!i.getInt8(0)&&i.getInt8(1)||g(V,{setInt8:function setInt8(t,r){a(this,t,r<<24>>24)},setUint8:function setUint8(t,r){a(this,t,r<<24>>24)}},{unsafe:!0})):(z=(B=function ArrayBuffer(t){d(this,z);var r=m(t);_(this,{type:P,bytes:q(K(r),0),byteLength:r}),f||(this.byteLength=r,this.detached=!1)})[C],V=(W=function DataView(r,e,n){var o,i,a;if(d(this,V),d(r,z),i=(o=D(r)).byteLength,(a=y(e))<0||a>i)throw new G("Wrong offset");if(a+(n=n===t?i-a:m(n))>i)throw new G("Wrong length");_(this,{type:j,buffer:r,byteLength:n,byteOffset:a,bytes:o.bytes}),f||(this.buffer=r,this.byteLength=n,this.byteOffset=a)})[C],f&&(addGetter(B,"byteLength",D),addGetter(W,"buffer",U),addGetter(W,"byteLength",U),addGetter(W,"byteOffset",U)),g(V,{getInt8:function getInt8(t){return get(this,1,t)[0]<<24>>24},getUint8:function getUint8(t){return get(this,1,t)[0]},getInt16:function getInt16(t){var r=get(this,2,t,arguments.length>1&&arguments[1]);return(r[1]<<8|r[0])<<16>>16},getUint16:function getUint16(t){var r=get(this,2,t,arguments.length>1&&arguments[1]);return r[1]<<8|r[0]},getInt32:function getInt32(t){return unpackInt32(get(this,4,t,arguments.length>1&&arguments[1]))},getUint32:function getUint32(t){return unpackInt32(get(this,4,t,arguments.length>1&&arguments[1]))>>>0},getFloat32:function getFloat32(t){return Y(get(this,4,t,arguments.length>1&&arguments[1]),23)},getFloat64:function getFloat64(t){return Y(get(this,8,t,arguments.length>1&&arguments[1]),52)},setInt8:function setInt8(t,r){set(this,1,t,packInt8,r)},setUint8:function setUint8(t,r){set(this,1,t,packInt8,r)},setInt16:function setInt16(t,r){set(this,2,t,packInt16,r,arguments.length>2&&arguments[2])},setUint16:function setUint16(t,r){set(this,2,t,packInt16,r,arguments.length>2&&arguments[2])},setInt32:function setInt32(t,r){set(this,4,t,packInt32,r,arguments.length>2&&arguments[2])},setUint32:function setUint32(t,r){set(this,4,t,packInt32,r,arguments.length>2&&arguments[2])},setFloat32:function setFloat32(t,r){set(this,4,t,packFloat32,r,arguments.length>2&&arguments[2])},setFloat64:function setFloat64(t,r){set(this,8,t,packFloat64,r,arguments.length>2&&arguments[2])}})),R(B,P),R(W,j),r.exports={ArrayBuffer:B,DataView:W}},function(t,r,e){t.exports="undefined"!=typeof ArrayBuffer&&"undefined"!=typeof DataView},function(t,r,e){var n=e(47);t.exports=function(t,r,e){for(var o in r)n(t,o,r[o],e);return t}},function(t,r,e){var n=e(24),o=TypeError;t.exports=function(t,r){if(n(r,t))return t;throw new o("Incorrect invocation")}},function(r,e,n){var o=n(61),i=n(64),a=RangeError;r.exports=function(r){var e,n;if(r===t)return 0;if((e=o(r))!==(n=i(e)))throw new a("Wrong length or index");return n}},function(t,r,e){var n=e(219);t.exports=Math.fround||function fround(t){return n(t,1.1920928955078125e-7,34028234663852886e22,11754943508222875e-54)}},function(t,r,e){var n=e(220),o=e(221),i=Math.abs;t.exports=function(t,r,e,a){var u,c,f=+t,s=i(f),l=n(f);return s<a?l*o(s/a/r)*a*r:(c=(u=(1+r/2220446049250313e-31)*s)-(u-s))>e||c!=c?l*Infinity:l*c}},function(t,r,e){t.exports=Math.sign||function sign(t){var r=+t;return 0===r||r!=r?r:r<0?-1:1}},function(t,r,e){var n=4503599627370496;t.exports=function(t){return t+n-n}},function(t,r,e){var n=Array,o=Math.abs,i=Math.pow,a=Math.floor,u=Math.log,c=Math.LN2;t.exports={pack:function(t,r,e){var f,s,l,h=n(e),p=8*e-r-1,g=(1<<p)-1,v=g>>1,d=23===r?i(2,-24)-i(2,-77):0,y=t<0||0===t&&1/t<0?1:0,m=0;for((t=o(t))!=t||t===Infinity?(s=t!=t?1:0,f=g):(f=a(u(t)/c),t*(l=i(2,-f))<1&&(f--,l*=2),(t+=f+v>=1?d/l:d*i(2,1-v))*l>=2&&(f++,l/=2),f+v>=g?(s=0,f=g):f+v>=1?(s=(t*l-1)*i(2,r),f+=v):(s=t*i(2,v-1)*i(2,r),f=0));r>=8;)h[m++]=255&s,s/=256,r-=8;for(f=f<<r|s,p+=r;p>0;)h[m++]=255&f,f/=256,p-=8;return h[m-1]|=128*y,h},unpack:function(t,r){var e,n=t.length,o=8*n-r-1,a=(1<<o)-1,u=a>>1,c=o-7,f=n-1,s=t[f--],l=127&s;for(s>>=7;c>0;)l=256*l+t[f--],c-=8;for(e=l&(1<<-c)-1,l>>=-c,c+=r;c>0;)e=256*e+t[f--],c-=8;if(0===l)l=1-u;else{if(l===a)return e?NaN:s?-Infinity:Infinity;e+=i(2,r),l-=u}return(s?-1:1)*e*i(2,l-r)}}},function(t,r,e){var n=e(3),o=e(224);n({target:"ArrayBuffer",stat:!0,forced:!o.NATIVE_ARRAY_BUFFER_VIEWS},{isView:o.isView})},function(r,e,n){var o,i,a,u=n(214),c=n(6),f=n(4),s=n(21),l=n(20),h=n(38),p=n(69),g=n(31),v=n(43),d=n(47),y=n(77),m=n(24),b=n(135),w=n(119),x=n(33),S=n(40),E=n(51),A=E.enforce,I=E.get,O=f.Int8Array,R=O&&O.prototype,M=f.Uint8ClampedArray,T=M&&M.prototype,k=O&&b(O),P=R&&b(R),j=Object.prototype,C=f.TypeError,N=x("toStringTag"),D=S("TYPED_ARRAY_TAG"),U="TypedArrayConstructor",_=u&&!!w&&"Opera"!==p(f.opera),L=!1,B={Int8Array:1,Uint8Array:1,Uint8ClampedArray:1,Int16Array:2,Uint16Array:2,Int32Array:4,Uint32Array:4,Float32Array:4,Float64Array:8},z={BigInt64Array:8,BigUint64Array:8},getTypedArrayConstructor=function(t){var r,e=b(t);if(l(e))return(r=I(e))&&h(r,U)?r[U]:getTypedArrayConstructor(e)},isTypedArray=function(t){if(!l(t))return!1;var r=p(t);return h(B,r)||h(z,r)};for(o in B)(a=(i=f[o])&&i.prototype)?A(a)[U]=i:_=!1;for(o in z)(a=(i=f[o])&&i.prototype)&&(A(a)[U]=i);if((!_||!s(k)||k===Function.prototype)&&(k=function TypedArray(){throw new C("Incorrect invocation")},_))for(o in B)f[o]&&w(f[o],k);if((!_||!P||P===j)&&(P=k.prototype,_))for(o in B)f[o]&&w(f[o].prototype,P);if(_&&b(T)!==P&&w(T,P),c&&!h(P,N))for(o in L=!0,y(P,N,{configurable:!0,get:function(){return l(this)?this[D]:t}}),B)f[o]&&v(f[o].prototype,D,o);r.exports={NATIVE_ARRAY_BUFFER_VIEWS:_,TYPED_ARRAY_TAG:L&&D,aTypedArray:function(t){if(isTypedArray(t))return t;throw new C("Target is not a typed array")},aTypedArrayConstructor:function(t){if(s(t)&&(!w||m(k,t)))return t;throw new C(g(t)+" is not a typed array constructor")},exportTypedArrayMethod:function(t,r,e,n){var o,i;if(c){if(e)for(o in B)if((i=f[o])&&h(i.prototype,t))try{delete i.prototype[t]}catch(a){try{i.prototype[t]=r}catch(u){}}P[t]&&!e||d(P,t,e?r:_&&R[t]||r,n)}},exportTypedArrayStaticMethod:function(t,r,e){var n,o;if(c){if(w){if(e)for(n in B)if((o=f[n])&&h(o,t))try{delete o[t]}catch(i){}if(k[t]&&!e)return;try{return d(k,t,e?r:_&&k[t]||r)}catch(i){}}for(n in B)!(o=f[n])||o[t]&&!e||d(o,t,r)}},getTypedArrayConstructor:getTypedArrayConstructor,isView:function isView(t){if(!l(t))return!1;var r=p(t);return"DataView"===r||h(B,r)||h(z,r)},isTypedArray:isTypedArray,TypedArray:k,TypedArrayPrototype:P}},function(r,e,n){var o=n(3),i=n(85),a=n(7),u=n(213),c=n(46),f=n(60),s=n(64),l=u.ArrayBuffer,h=u.DataView,p=h.prototype,g=i(l.prototype.slice),v=i(p.getUint8),d=i(p.setUint8);o({target:"ArrayBuffer",proto:!0,unsafe:!0,forced:a(function(){return!new l(2).slice(1,t).byteLength})},{slice:function slice(r,e){var n,o,i,a,u,p,y
;if(g&&e===t)return g(c(this),r);for(n=c(this).byteLength,o=f(r,n),i=f(e===t?n:e,n),a=new l(s(i-o)),u=new h(this),p=new h(a),y=0;o<i;)d(p,y++,v(u,o++));return a}})},function(t,r,e){e(227)},function(t,r,e){var n=e(3),o=e(213);n({global:!0,constructor:!0,forced:!e(214)},{DataView:o.DataView})},function(t,r,e){var n=e(3),o=e(14),i=Math.pow,a=i(2,-24),u=.0009765625,c=o(DataView.prototype.getUint16);n({target:"DataView",proto:!0},{getFloat16:function getFloat16(t){return r=c(this,t,arguments.length>1&&arguments[1]),e=r>>>15,o=1023&r,31===(n=r>>>10&31)?0===o?0===e?Infinity:-Infinity:NaN:0===n?o*(0===e?a:-a):i(2,n-15)*(0===e?1+o*u:-1-o*u);var r,e,n,o}})},function(t,r,e){var n=e(3),o=e(14),i=e(230),a=e(217),u=e(231),c=e(221),f=Math.floor,s=Math.pow,l=1024,h=o(DataView.prototype.setUint16);n({target:"DataView",proto:!0},{setFloat16:function setFloat16(t,r){h(i(this),a(t),function(t){var r,e,n;return t!=t?32256:0===t?(1/t===-Infinity)<<15:((r=t<0)&&(t=-t),t>=65520?r<<15|31744:t<61005353927612305e-21?r<<15|c(16777216*t):-15===(e=f(u(t)))?r<<15|l:(n=c((t*s(2,-e)-1)*l))===l?r<<15|e+16<<10:r<<15|e+15<<10|n)}(+r),arguments.length>2&&arguments[2])}})},function(t,r,e){var n=e(69),o=TypeError;t.exports=function(t){if("DataView"===n(t))return t;throw new o("Argument is not a DataView")}},function(t,r,e){var n=Math.log,o=Math.LN2;t.exports=Math.log2||function log2(t){return n(t)/o}},function(t,r,e){var n=e(6),o=e(77),i=e(233),a=ArrayBuffer.prototype;n&&!("detached"in a)&&o(a,"detached",{configurable:!0,get:function detached(){return i(this)}})},function(t,r,e){var n=e(4),o=e(214),i=e(234),a=n.DataView;t.exports=function(t){if(!o||0!==i(t))return!1;try{return new a(t),!1}catch(r){return!0}}},function(t,r,e){var n=e(4),o=e(120),i=e(15),a=n.ArrayBuffer,u=n.TypeError;t.exports=a&&o(a.prototype,"byteLength","get")||function(t){if("ArrayBuffer"!==i(t))throw new u("ArrayBuffer expected");return t.byteLength}},function(r,e,n){var o=n(3),i=n(236);i&&o({target:"ArrayBuffer",proto:!0},{transfer:function transfer(){return i(this,arguments.length?arguments[0]:t,!0)}})},function(r,e,n){var o=n(4),i=n(14),a=n(120),u=n(217),c=n(237),f=n(234),s=n(238),l=n(240),h=o.structuredClone,p=o.ArrayBuffer,g=o.DataView,v=Math.max,d=Math.min,y=p.prototype,m=g.prototype,b=i(y.slice),w=a(y,"resizable","get"),x=a(y,"maxByteLength","get"),S=i(m.getInt8),E=i(m.setInt8);r.exports=(l||s)&&function(r,e,n){var o,i,a,y,m,A,I=f(r),O=e===t?I:u(e),R=!w||!w(r);if(c(r),l&&(r=h(r,{transfer:[r]}),I===O&&(n||R)))return r;if(I>=O&&(!n||R))o=b(r,0,O);else for(i=n&&!R&&x?{maxByteLength:v(O,x(r))}:t,o=new p(O,i),a=new g(r),y=new g(o),m=d(O,I),A=0;A<m;A++)E(y,A,S(a,A));return l||s(r),o}},function(t,r,e){var n=e(233),o=TypeError;t.exports=function(t){if(n(t))throw new o("ArrayBuffer is detached");return t}},function(t,r,e){var n,o,i,a,u=e(4),c=e(239),f=e(240),s=u.structuredClone,l=u.ArrayBuffer,h=u.MessageChannel,p=!1;if(f)p=function(t){s(t,{transfer:[t]})};else if(l)try{h||(n=c("worker_threads"))&&(h=n.MessageChannel),h&&(o=new h,i=new l(2),a=function(t){o.port1.postMessage(null,[t])},2===i.byteLength&&(a(i),0===i.byteLength&&(p=a)))}catch(g){}t.exports=p},function(t,r,e){var n=e(4),o=e(189);t.exports=function(t){if(o){try{return n.process.getBuiltinModule(t)}catch(r){}try{return Function('return require("'+t+'")')()}catch(r){}}}},function(t,r,e){var n=e(4),o=e(7),i=e(27),a=e(190),u=n.structuredClone;t.exports=!!u&&!o(function(){var t,r;return!("DENO"===a&&i>92||"NODE"===a&&i>94||"BROWSER"===a&&i>97)&&(t=new ArrayBuffer(8),r=u(t,{transfer:[t]}),0!==t.byteLength||8!==r.byteLength)})},function(r,e,n){var o=n(3),i=n(236);i&&o({target:"ArrayBuffer",proto:!0},{transferToFixedLength:function transferToFixedLength(){return i(this,arguments.length?arguments[0]:t,!1)}})},function(t,r,e){var n=e(3),o=e(14),i=e(7)(function(){return 120!==new Date(16e11).getYear()}),a=o(Date.prototype.getFullYear);n({target:"Date",proto:!0,forced:i},{getYear:function getYear(){return a(this)-1900}})},function(t,r,e){var n=e(3),o=e(14),i=Date,a=o(i.prototype.getTime);n({target:"Date",stat:!0},{now:function now(){return a(new i)}})},function(t,r,e){var n=e(3),o=e(14),i=e(61),a=Date.prototype,u=o(a.getTime),c=o(a.setFullYear);n({target:"Date",proto:!0},{setYear:function setYear(t){var r,e;return u(this),(r=+t)!=r?c(this,r):(e=i(r),c(this,e>=0&&e<=99?e+1900:e))}})},function(t,r,e){e(3)({target:"Date",proto:!0},{toGMTString:Date.prototype.toUTCString})},function(t,r,e){var n=e(3),o=e(247);n({target:"Date",proto:!0,forced:Date.prototype.toISOString!==o},{toISOString:o})},function(t,r,e){var n=e(14),o=e(7),i=e(248).start,a=RangeError,u=isFinite,c=Math.abs,f=Date.prototype,s=f.toISOString,l=n(f.getTime),h=n(f.getUTCDate),p=n(f.getUTCFullYear),g=n(f.getUTCHours),v=n(f.getUTCMilliseconds),d=n(f.getUTCMinutes),y=n(f.getUTCMonth),m=n(f.getUTCSeconds);t.exports=o(function(){return"0385-07-25T07:06:39.999Z"!==s.call(new Date(-50000000000001))})||!o(function(){s.call(new Date(NaN))})?function toISOString(){var t,r,e,n;if(!u(l(this)))throw new a("Invalid time value");return r=p(t=this),e=v(t),(n=r<0?"-":r>9999?"+":"")+i(c(r),n?6:4,0)+"-"+i(y(t)+1,2,0)+"-"+i(h(t),2,0)+"T"+i(g(t),2,0)+":"+i(d(t),2,0)+":"+i(m(t),2,0)+"."+i(e,3,0)+"Z"}:s},function(r,e,n){var o=n(14),i=n(64),a=n(68),u=n(249),c=n(16),f=o(u),s=o("".slice),l=Math.ceil,createMethod=function(r){return function(e,n,o){var u,h,p,g=a(c(e)),v=i(n),d=g.length;return v<=d||""===(u=o===t?" ":a(o))?g:((p=f(u,l((h=v-d)/u.length))).length>h&&(p=s(p,0,h)),r?g+p:p+g)}};r.exports={start:createMethod(!1),end:createMethod(!0)}},function(t,r,e){var n=e(61),o=e(68),i=e(16),a=RangeError,u=Math.floor;t.exports=function repeat(t){var r=o(i(this)),e="",c=n(t);if(c<0||c===Infinity)throw new a("Wrong number of repetitions");for(;c>0;(c=u(c/2))&&(r+=r))c%2&&(e+=r);return e}},function(t,r,e){var n=e(3),o=e(7),i=e(39),a=e(19);n({target:"Date",proto:!0,forced:o(function(){return null!==new Date(NaN).toJSON()||1!==Date.prototype.toJSON.call({toISOString:function(){return 1}})})},{toJSON:function toJSON(t){var r=i(this),e=a(r,"number");return"number"!=typeof e||isFinite(e)?r.toISOString():null}})},function(t,r,e){var n=e(38),o=e(47),i=e(252),a=e(33)("toPrimitive"),u=Date.prototype;n(u,a)||o(u,a,i)},function(t,r,e){var n=e(46),o=e(32),i=TypeError;t.exports=function(t){if(n(this),"string"===t||"default"===t)t="string";else if("number"!==t)throw new i("Incorrect hint");return o(this,t)}},function(t,r,e){var n=e(14),o=e(47),i=Date.prototype,a="Invalid Date",u="toString",c=n(i[u]),f=n(i.getTime);String(new Date(NaN))!==a&&o(i,u,function toString(){var t=f(this);return t==t?c(this):a})},function(r,e,n){var o=n(3),i=n(6),a=n(23),u=n(30),c=n(216),f=n(47),s=n(215),l=n(77),h=n(33),p=n(51),g=n(255),v=a("SuppressedError"),d=ReferenceError,y=h("dispose"),m=h("toStringTag"),b="DisposableStack",w=p.set,x=p.getterFor(b),S="sync-dispose",E="disposed",getPendingDisposableStackInternalState=function(t){var r=x(t);if(r.state===E)throw new d(b+" already disposed");return r},A=function DisposableStack(){w(c(this,I),{type:b,state:"pending",stack:[]}),i||(this.disposed=!1)},I=A.prototype;s(I,{dispose:function dispose(){var t,r,e,n,o,a=x(this);if(a.state!==E){for(a.state=E,i||(this.disposed=!0),r=(t=a.stack).length,e=!1;r;){o=t[--r],t[r]=null;try{o()}catch(u){e?n=new v(u,n):(e=!0,n=u)}}if(a.stack=null,e)throw n}},use:function use(t){return g(getPendingDisposableStackInternalState(this),t,S),t},adopt:function adopt(r,e){var n=getPendingDisposableStackInternalState(this);return u(e),g(n,t,S,function(){e(r)}),r},defer:function defer(r){var e=getPendingDisposableStackInternalState(this);u(r),g(e,t,S,r)},move:function move(){var t=getPendingDisposableStackInternalState(this),r=new A;return x(r).stack=t.stack,t.stack=[],t.state=E,i||(this.disposed=!0),r}}),i&&l(I,"disposed",{configurable:!0,get:function disposed(){return x(this).state===E}}),f(I,y,I.dispose,{name:"dispose"}),f(I,m,b,{nonWritable:!0}),o({global:!0,constructor:!0},{DisposableStack:A})},function(r,e,n){var o=n(23),i=n(8),a=n(14),u=n(84),c=n(46),f=n(30),s=n(17),l=n(29),h=n(33),p=h("asyncDispose"),g=h("dispose"),v=a([].push),createDisposableResource=function(r,e,n){return arguments.length<3&&!s(r)&&(n=f(function(r,e){if("async-dispose"===e){var n=l(r,p);return n!==t||(n=l(r,g))===t?n:function(){var r=this;return new(o("Promise"))(function(e){i(n,r),e(t)})}}return l(r,g)}(c(r),e))),n===t?function(){return t}:u(n,r)};r.exports=function(r,e,n,o){var i;if(arguments.length<4){if(s(e)&&"sync-dispose"===n)return;i=createDisposableResource(e,n)}else i=createDisposableResource(t,n,o);v(r.stack,i)}},function(t,r,e){var n=e(3),o=e(14),i=e(68),a=o("".charAt),u=o("".charCodeAt),c=o(/./.exec),f=o(1.1.toString),s=o("".toUpperCase),l=o([].join),h=Array,p=/[\w*+\-./@]/,hex=function(t,r){for(var e=f(t,16);e.length<r;)e="0"+e;return e};n({global:!0},{escape:function escape(t){var r,e,n,o=i(t),f=o.length,g=h(f);for(r=0;r<f;r++)e=a(o,r),c(p,e)?g[r]=e:(n=u(e,0),g[r]=n<256?"%"+s(hex(n,2)):"%u"+s(hex(n,4)));return l(g,"")}})},function(t,r,e){var n=e(3),o=e(258);n({target:"Function",proto:!0,forced:Function.bind!==o},{bind:o})},function(t,r,e){var n=e(14),o=e(30),i=e(20),a=e(38),u=e(76),c=e(9),f=Function,s=n([].concat),l=n([].join),h={};t.exports=c?f.bind:function bind(t){var r=o(this),e=r.prototype,n=u(arguments,1),c=function bound(){var e=s(n,u(arguments));return this instanceof c?function(t,r,e){var n,o;if(!a(h,r)){for(n=[],o=0;o<r;o++)n[o]="a["+o+"]";h[r]=f("C,a","return new C("+l(n,",")+")")}return h[r](t,e)}(r,e.length,e):r.apply(t,e)};return i(e)&&(c.prototype=e),c}},function(t,r,e){var n=e(21),o=e(20),i=e(44),a=e(24),u=e(33),c=e(48),f=u("hasInstance"),s=Function.prototype;f in s||i.f(s,f,{value:c(function(t){if(!n(this)||!o(t))return!1;var r=this.prototype;return o(r)?a(r,t):t instanceof this},f)})},function(t,r,e){var n=e(6),o=e(49).EXISTS,i=e(14),a=e(77),u=Function.prototype,c=i(u.toString),f=/function\b(?:\s|\/\*[\S\s]*?\*\/|\/\/[^\n\r]*[\n\r]+)*([^\s(/]*)/,s=i(f.exec);n&&!o&&a(u,"name",{configurable:!0,get:function(){try{return s(f,c(this))[1]}catch(t){return""}}})},function(t,r,e){var n=e(3),o=e(4);n({global:!0,forced:o.globalThis!==o},{globalThis:o})},function(t,r,e){var n=e(3),o=e(4),i=e(216),a=e(46),u=e(21),c=e(135),f=e(77),s=e(90),l=e(7),h=e(38),p=e(33),g=e(179).IteratorPrototype,v=e(6),d=e(36),y="constructor",m="Iterator",b=p("toStringTag"),w=TypeError,x=o[m],S=d||!u(x)||x.prototype!==g||!l(function(){x({})}),E=function Iterator(){if(i(this,g),c(this)===g)throw new w("Abstract class Iterator not directly constructable")},defineIteratorPrototypeAccessor=function(t,r){v?f(g,t,{configurable:!0,get:function(){return r},set:function(r){if(a(this),this===g)throw new w("You can't redefine this property");h(this,t)?this[t]=r:s(this,t,r)}}):g[t]=r};h(g,b)||defineIteratorPrototypeAccessor(b,m),!S&&h(g,y)&&g[y]!==Object||defineIteratorPrototypeAccessor(y,E),E.prototype=g,n({global:!0,constructor:!0,forced:S},{Iterator:E})},function(t,r,e){var n=e(3),o=e(46),i=e(8),a=e(264),u=e(267),c=e(268),f=e(14),s=e(36),l=f([].push),h=a(function(){for(var t,r=this.iterator,e=this.next,n=this.chunkSize,a=[];;){if((t=o(i(e,r))).done)return a.length?a:void(this.done=!0);if(l(a,t.value),a.length===n)return a}});n({target:"Iterator",proto:!0,real:!0,forced:s},{chunks:function chunks(t){return o(this),c(t,this),new h(u(this),{chunkSize:t})}})},function(r,e,n){var o=n(8),i=n(71),a=n(43),u=n(215),c=n(33),f=n(51),s=n(29),l=n(179).IteratorPrototype,h=n(180),p=n(142),g=n(265),v=n(266),d=c("toStringTag"),y="IteratorHelper",m="WrapForValidIterator",b="normal",w="throw",x=f.set,createIteratorProxyPrototype=function(r){var e=f.getterFor(r?m:y);return u(i(l),{next:function next(){var n,o=e(this);if(r)return o.nextHandler();if(o.done)return h(t,!0);try{return n=o.nextHandler(),o.done&&v(o),o.returnHandlerResult?n:h(n,o.done)}catch(i){throw o.done=!0,v(o),i}},"return":function(){var n,i=e(this),a=i.iterator,u=i.inner,c=i.openIters,f=i.done;if(i.done=!0,r)return(n=s(a,"return"))?o(n,a):h(t,!0);if(v(i),f)return h(t,!0);if(u)try{p(u.iterator,b)}catch(l){return p(a,w,l)}if(c)try{g(c,b)}catch(l){if(a)return p(a,w,l);throw l}return a&&p(a,b),h(t,!0)}})},S=createIteratorProxyPrototype(!0),E=createIteratorProxyPrototype(!1);a(E,d,"Iterator Helper"),r.exports=function(t,r,e){var n=function Iterator(n,o){o?(o.iterator=n.iterator,o.next=n.next):o=n,o.type=r?m:y,o.returnHandlerResult=!!e,o.nextHandler=t,o.counter=0,o.done=!1,x(this,o)};return n.prototype=r?S:E,n}},function(r,e,n){var o=n(142);r.exports=function(r,e,n){for(var i=r.length-1;i>=0;i--)if(r[i]!==t)try{n=o(r[i].iterator,e,n)}catch(a){e="throw",n=a}if("throw"===e)throw n;return n}},function(t,r,e){t.exports=function(t){t.iterator=t.next=t.nextHandler=t.mapper=t.predicate=t.inner=t.iterables=t.iters=t.openIters=t.padding=t.finishResults=t.buffer=null}},function(t,r,e){t.exports=function(t){return{iterator:t,next:t.next,done:!1}}},function(r,e,n){var o=n(269),i=n(142),a=RangeError,u=TypeError,c="Chunk size must be an integer in [1, 2^32-1]";r.exports=function(r,e){return"number"==typeof r&&o(r)?0===r||r>>>0!==r?i(e,"throw",new a(c)):t:i(e,"throw",new u(c))}},function(t,r,e){var n=e(20),o=Math.floor;t.exports=Number.isInteger||function isInteger(t){return!n(t)&&isFinite(t)&&o(t)===t}},function(t,r,e){var n=e(3),o=e(8),i=e(30),a=e(46),u=e(141),c=e(264),f=e(36),s=Array,l=c(function(){for(var t,r,e,n,i;;){if(!(t=this.iterator)){if((r=this.nextIterableIndex++)>=(e=this.iterables).length)return void(this.done=!0);n=e[r],this.iterables[r]=null,t=this.iterator=a(o(n.method,n.iterable)),this.next=t.next}if(!(i=a(o(this.next,t))).done)return i.value;this.iterator=null,this.next=null}});n({target:"Iterator",stat:!0,forced:f},{concat:function concat(){var t,r,e=arguments.length,n=s(e);for(t=0;t<e;t++)r=a(arguments[t]),n[t]={iterable:r,method:i(u(r))};return new l({iterables:n,nextIterableIndex:0,iterator:null,next:null})}})},function(t,r,e){var n=e(8),o=e(47),i=e(29),a=e(38),u=e(33),c=e(179).IteratorPrototype,f=u("dispose");a(c,f)||o(c,f,function(){var t=i(this,"return");t&&n(t,this)})},function(t,r,e){var n=e(3),o=e(8),i=e(46),a=e(267),u=e(273),c=e(274),f=e(142),s=e(264),l=e(275),h=e(276),p=e(36),g=RangeError,v=Infinity,d=!p&&!l("drop",0),y=!p&&!d&&h("drop",RangeError),m=p||d||y||!function(){try{Iterator.prototype.drop.call({next:function(){return{done:!0}}},9007199254740992)}catch(t){return t instanceof g}}(),b=s(function(){for(var t,r=this.iterator,e=this.next;this.remaining;)if(this.remaining--,t=i(o(e,r)),this.done=!!t.done)return;if(t=i(o(e,r)),!(this.done=!!t.done))return t.value});n({target:"Iterator",proto:!0,real:!0,forced:m},{drop:function drop(t){var r;i(this);try{if((r=c(u(+t)))>9007199254740991&&r!==v)throw new g("The argument should be a safe integer")}catch(e){f(this,"throw",e)}return y?o(y,this,r):new b(a(this),{remaining:r})}})},function(t,r,e){var n=RangeError;t.exports=function(t){if(t==t)return t;throw new n("NaN is not allowed")}},function(t,r,e){var n=e(61),o=RangeError;t.exports=function(t){var r=n(t);if(r<0)throw new o("The argument can't be less than 0");return r}},function(t,r,e){t.exports=function(t,r){var e="function"==typeof Iterator&&Iterator.prototype[t];if(e)try{e.call({next:null},r).next()}catch(n){return!0}}},function(t,r,e){var n=e(4);t.exports=function(t,r){var e=n.Iterator,o=e&&e.prototype,i=o&&o[t],a=!1;if(i)try{i.call({next:function(){return{done:!0}},"return":function(){a=!0}},-1)}catch(u){u instanceof r||(a=!1)}if(!a)return i}},function(t,r,e){var n=e(3),o=e(8),i=e(137),a=e(30),u=e(46),c=e(267),f=e(142),s=e(276)("every",TypeError);n({target:"Iterator",proto:!0,real:!0,forced:s},{every:function every(t){var r,e;u(this);try{a(t)}catch(n){f(this,"throw",n)}return s?o(s,this,t):(r=c(this),e=0,!i(r,function(r,n){if(!t(r,e++))return n()},{IS_RECORD:!0,INTERRUPTED:!0}).stopped)}})},function(t,r,e){var n=e(3),o=e(8),i=e(30),a=e(46),u=e(267),c=e(264),f=e(171),s=e(36),l=e(142),h=e(275),p=e(276),g=!s&&!h("filter",function(){}),v=!s&&!g&&p("filter",TypeError),d=s||g||v,y=c(function(){for(var t,r,e=this.iterator,n=this.predicate,i=this.next;;){if(t=a(o(i,e)),this.done=!!t.done)return;if(f(e,n,[r=t.value,this.counter++],!0))return r}});n({target:"Iterator",proto:!0,real:!0,forced:d},{filter:function filter(t){a(this);try{i(t)}catch(r){l(this,"throw",r)}return v?o(v,this,t):new y(u(this),{predicate:t})}})},function(t,r,e){var n=e(3),o=e(8),i=e(137),a=e(30),u=e(46),c=e(267),f=e(142),s=e(276)("find",TypeError);n({target:"Iterator",proto:!0,real:!0,forced:s},{find:function find(t){var r,e;u(this);try{a(t)}catch(n){f(this,"throw",n)}return s?o(s,this,t):(r=c(this),e=0,i(r,function(r,n){if(t(r,e++))return n(r)},{IS_RECORD:!0,INTERRUPTED:!0}).result)}})},function(t,r,e){var n=e(3),o=e(8),i=e(30),a=e(46),u=e(267),c=e(281),f=e(264),s=e(142),l=e(7),h=e(36),p=e(275),g=e(276),v=!h&&l(function(){return 1!==[1].values().flatMap(function(){return[1]}).find(function(){return!0})}),d=!h&&!v&&!p("flatMap",function(){}),y=!h&&!v&&!d&&g("flatMap",TypeError),m=h||v||d||y,b=f(function(){for(var t,r,e=this.iterator,n=this.mapper;;){if(r=this.inner)try{if(!(t=a(o(r.next,r.iterator))).done)return t.value;this.inner=null}catch(i){s(e,"throw",i)}if(t=a(o(this.next,e)),this.done=!!t.done)return;try{this.inner=c(n(t.value,this.counter++),!1)}catch(i){s(e,"throw",i)}}});n({target:"Iterator",proto:!0,real:!0,forced:m},{flatMap:function flatMap(t){a(this);try{i(t)}catch(r){s(this,"throw",r)}return y?o(y,this,t):new b(u(this),{mapper:t,inner:null})}})},function(r,e,n){var o=n(8),i=n(46),a=n(267),u=n(141);r.exports=function(r,e){e&&"string"==typeof r||i(r);var n=u(r);return a(i(n!==t?o(n,r):r))}},function(t,r,e){var n=e(3),o=e(8),i=e(137),a=e(30),u=e(46),c=e(267),f=e(142),s=e(276)("forEach",TypeError);n({target:"Iterator",proto:!0,real:!0,forced:s},{forEach:function forEach(t){var r,e;u(this);try{a(t)}catch(n){f(this,"throw",n)}if(s)return o(s,this,t);r=c(this),e=0,i(r,function(r){t(r,e++)},{IS_RECORD:!0})}})},function(t,r,e){var n=e(3),o=e(8),i=e(39),a=e(24),u=e(179).IteratorPrototype,c=e(264),f=e(281),s=e(36)||function(){try{Iterator.from({"return":null})["return"]()}catch(t){return!0}}(),l=c(function(){return o(this.next,this.iterator)},!0);n({target:"Iterator",stat:!0,forced:s},{from:function from(t){var r=f("string"==typeof t?i(t):t,!0);return a(u,r.iterator)?r.iterator:new l(r)}})},function(r,e,n){var o=n(3),i=n(46),a=n(269),u=n(137),c=n(142),f=n(285),s=n(36),l=RangeError,h=TypeError,p=Infinity,g="skippedElements should be a positive safe integer";o({target:"Iterator",proto:!0,real:!0,forced:s},{includes:function includes(r){var e,n,o;i(this),e=arguments.length>1?arguments[1]:t,n=0;try{if(e===t)o=0;else{if(e!==p&&e!==-p&&!a(e))throw new h(g);o=e}if(o<0||o!==p&&o>9007199254740991)throw new l(g)}catch(s){c(this,"throw",s)}return u(this,function(t,e){if(n<o)n++;else if(f(t,r))return e()},{IS_ITERATOR:!0,INTERRUPTED:!0}).stopped}})},function(t,r,e){t.exports=function(t,r){return t===r||t!=t&&r!=r}},function(r,e,n){var o=n(3),i=n(68),a=n(46),u=n(17),c=n(137),f=n(142),s=n(14),l=n(36),h=s([].join),p=s([].push);o({target:"Iterator",proto:!0,real:!0,forced:l},{join:function join(r){var e,n;a(this);try{e=r===t?",":i(r)}catch(o){f(this,"throw",o)}return n=[],c(this,function(t){p(n,u(t)?"":i(t))},{IS_ITERATOR:!0}),h(n,e)}})},function(t,r,e){var n=e(3),o=e(8),i=e(30),a=e(46),u=e(267),c=e(264),f=e(171),s=e(142),l=e(275),h=e(276),p=e(36),g=!p&&!l("map",function(){}),v=!p&&!g&&h("map",TypeError),d=p||g||v,y=c(function(){var t=this.iterator,r=a(o(this.next,t));if(!(this.done=!!r.done))return f(t,this.mapper,[r.value,this.counter++],!0)});n({target:"Iterator",proto:!0,real:!0,forced:d},{map:function map(t){a(this);try{i(t)}catch(r){s(this,"throw",r)}return v?o(v,this,t):new y(u(this),{mapper:t})}})},function(r,e,n){var o=n(3),i=n(137),a=n(30),u=n(46),c=n(267),f=n(142),s=n(276),l=n(117),h=n(7),p=TypeError,g=h(function(){[].keys().reduce(function(){},t)}),v=!g&&s("reduce",p);o({target:"Iterator",proto:!0,real:!0,forced:g||v},{reduce:function reduce(r){var e,n,o,s;u(this);try{a(r)}catch(h){f(this,"throw",h)}if(n=(e=arguments.length<2)?t:arguments[1],v)return l(v,this,e?[r]:[r,n]);if(o=c(this),s=0,i(o,function(t){e?(e=!1,n=t):n=r(n,t,s),s++},{IS_RECORD:!0}),e)throw new p("Reduce of empty iterator with no initial value");return n}})},function(t,r,e){var n=e(3),o=e(8),i=e(137),a=e(30),u=e(46),c=e(267),f=e(142),s=e(276)("some",TypeError);n({target:"Iterator",proto:!0,real:!0,forced:s},{some:function some(t){var r,e;u(this);try{a(t)}catch(n){f(this,"throw",n)}return s?o(s,this,t):(r=c(this),e=0,i(r,function(r,n){if(t(r,e++))return n()},{IS_RECORD:!0,INTERRUPTED:!0}).stopped)}})},function(r,e,n){var o=n(3),i=n(8),a=n(46),u=n(267),c=n(273),f=n(274),s=n(264),l=n(142),h=n(275),p=n(276),g=n(36),v=RangeError,d=Infinity,y=!g&&!h("take",1),m=!g&&!y&&p("take",RangeError),b=g||y||m||!function(){try{Iterator.prototype.take.call({next:function(){return{done:!0}}},9007199254740992)}catch(t){return t instanceof v}}(),w=s(function(){var r,e=this.iterator;return this.remaining--?(r=a(i(this.next,e)),(this.done=!!r.done)?t:r.value):(this.done=!0,l(e,"normal",t))});o({target:"Iterator",proto:!0,real:!0,forced:b},{take:function take(t){var r;a(this);try{if((r=f(c(+t)))>9007199254740991&&r!==d)throw new v("The argument should be a safe integer")}catch(e){l(this,"throw",e)}return m?i(m,this,r):new w(u(this),{remaining:r})}})},function(t,r,e){var n=e(3),o=e(46),i=e(90),a=e(137),u=e(267);n({target:"Iterator",proto:!0,real:!0},{toArray:function toArray(){var t=[],r=0;return a(u(o(this)),function(e){i(t,r++,e)},{IS_RECORD:!0}),t}})},function(r,e,n){var o=n(3),i=n(293);o({target:"Iterator",proto:!0,real:!0,forced:n(36)},{windows:function windows(r){return i(this,r,arguments.length<2?t:arguments[1])}})},function(r,e,n){var o=n(46),i=n(8),a=n(264),u=n(180),c=n(267),f=n(142),s=n(268),l=n(14),h=TypeError,p=l([].push),g=l([].slice),v="allow-partial",d=a(function(){for(var r,e,n=this.iterator,a=this.next,c=this.buffer,f=this.windowSize,s=this.allowPartial;;){if(r=o(i(a,n)),e=this.done=!!r.done,s&&e&&c.length&&c.length<f)return u(g(c,0),!1);if(e)return u(t,!0);if(c.length===f&&(this.buffer=c=g(c,1)),p(c,r.value),c.length===f)return u(g(c,0),!1)}},!1,!0);r.exports=function(r,e,n){return o(r),s(e,r),n!==t&&"only-full"!==n&&n!==v?f(r,"throw",new h("Incorrect `undersized` argument")):new d(c(r),{windowSize:e,buffer:[],allowPartial:n===v})}},function(r,e,n){var o=n(3),i=n(46),a=n(295),u=n(8),c=n(14),f=n(296),s=n(281),l=n(297),h=n(142),p=n(265),g=n(298),v=n(36),d=c([].concat),y=c([].push),m="throw";o({target:"Iterator",stat:!0,forced:v},{zip:function zip(r){var e,n,o,c,v,b,w,x,S,E,A,I,O,R;for(i(r),e=arguments.length>1?a(arguments[1]):t,o="longest"===(n=l(e))?a(e&&e.padding):t,c=[],v=[],b=f(r);!x;){try{x=(S=i(u(b.next,b.iterator))).done}catch(M){return p(c,m,M)}if(!x){try{w=s(S.value,!1)}catch(M){return p(d([b],c),m,M)}y(c,w)}}if(E=c.length,"longest"===n)if(o===t)for(A=0;A<E;A++)y(v,t);else{try{O=f(o)}catch(M){return p(c,m,M)}for(R=!0,A=0;A<E;A++)if(R){try{I=(S=i(u(O.next,O.iterator))).done,S=S.value}catch(M){return p(c,m,M)}I?R=!1:y(v,S)}else y(v,t);if(R)try{h(O.iterator,"normal")}catch(M){return p(c,m,M)}}return g(c,n,v)}})},function(r,e,n){var o=n(20),i=String,a=TypeError;r.exports=function(r){if(r===t||o(r))return r;throw new a(i(r)+" is not an object or undefined")}},function(t,r,e){var n=e(140),o=e(267);t.exports=function(t){return o(n(t))}},function(r,e,n){var o=TypeError;r.exports=function(r){var e=r&&r.mode;if(e===t||"shortest"===e||"longest"===e||"strict"===e)return e||"shortest";throw new o("Incorrect `mode` option")}},function(r,e,n){var o=n(8),i=n(14),a=n(46),u=n(264),c=n(265),f=TypeError,s=i([].slice),l=i([].push),h="Iterator is exhausted",p="throw",g=u(function(){var r,e,n,i,u,s,g,v,d,y,m,b,w,x=this.iterCount;if(x){for(r=this.openIters,e=this.iters,n=this.padding,i=this.mode,u=this.finishResults,s=[],d=0;d<x;d++){if(null===(y=e[d]))g=n[d];else{try{v=(g=a(o(y.next,y.iterator))).done,g=g.value}catch(S){return r[d]=t,c(r,p,S)}if(v){if(r[d]=t,this.openItersCount--,"shortest"===i)return this.done=!0,c(r,"normal",t);if("strict"===i){if(d)return c(r,p,new f(h));for(w=1;w<x;w++){try{b=(m=a(o(e[w].next,e[w].iterator))).done,m=m.value}catch(S){return r[w]=t,c(r,p,S)}if(!b)return c(r,p,new f(h));r[w]=t,this.openItersCount--}return void(this.done=!0)}if(!this.openItersCount)return void(this.done=!0);e[d]=null,g=n[d]}}l(s,g)}return u?u(s):s}this.done=!0});r.exports=function(t,r,e,n){var o=t.length;return new g({iters:t,iterCount:o,openIters:s(t,0),openItersCount:o,mode:r,padding:e,finishResults:n})}},function(r,e,n){var o=n(3),i=n(46),a=n(295),u=n(90),c=n(8),f=n(14),s=n(23),l=n(10),h=n(281),p=n(297),g=n(265),v=n(298),d=n(36),y=f([].push),m="throw";o({target:"Iterator",stat:!0,forced:d},{zipKeyed:function zipKeyed(r){var e,n,o,f,d,b,w,x,S,E,A,I;for(i(r),e=arguments.length>1?a(arguments[1]):t,o="longest"===(n=p(e))?a(e&&e.padding):t,f=[],d=[],b=s("Reflect","ownKeys")(r),w=[],x=l.f,S=0;S<b.length;S++)try{if(!c(x,r,E=b[S]))continue;(A=r[E])!==t&&(y(w,E),y(f,h(A,!1)))}catch(O){return g(f,m,O)}if(I=f.length,"longest"===n)if(o===t)for(S=0;S<I;S++)y(d,t);else for(S=0;S<w.length;S++){try{A=o[w[S]]}catch(O){return g(f,m,O)}y(d,A)}return v(f,n,d,function(t){var r,e=s("Object","create")(null);for(r=0;r<I;r++)u(e,w[r],t[r]);return e})}})},function(t,r,e){e(3)({target:"JSON",stat:!0,forced:!e(98)},{isRawJSON:e(95)})},function(r,e,n){var o,i,a=n(3),u=n(6),c=n(4),f=n(23),s=n(14),l=n(8),h=n(21),p=n(20),g=n(88),v=n(38),d=n(68),y=n(63),m=n(90),b=n(7),w=n(97),x=n(26),S=c.JSON,E=c.Number,A=c.SyntaxError,I=S&&S.parse,O=f("Object","keys"),R=Object.getOwnPropertyDescriptor,M=s("".charAt),T=s("".slice),k=s(/./.exec),P=s([].push),j=/^\d$/,C=/^[1-9]$/,N=/^[\d-]$/,D=/^[\t\n\r ]$/,internalize=function(r,e,n,o){var i,a,u,c,f,s,h,d=r[e],m=o&&d===o.value,b=m&&"string"==typeof o.source?{source:o.source}:{};if(p(d))if(s=g(d),h=m?o.nodes:s?[]:{},s)for(i=h.length,u=y(d),c=0;c<u;c++)internalizeProperty(d,c,internalize(d,""+c,n,c<i?h[c]:t));else for(a=O(d),u=y(a),c=0;c<u;c++)internalizeProperty(d,f=a[c],internalize(d,f,n,v(h,f)?h[f]:t));return l(n,r,e,d,b)},internalizeProperty=function(r,e,n){if(u){var o=R(r,e);if(o&&!o.configurable)return}n===t?delete r[e]:m(r,e,n)},Node=function(t,r,e,n){this.value=t,this.end=r,this.source=e,this.nodes=n},Context=function(t,r){this.source=t,this.index=r};Context.prototype={fork:function(t){return new Context(this.source,t)},parse:function(){var t=this.source,r=this.skip(D,this.index),e=this.fork(r),n=M(t,r);if(k(N,n))return e.number();switch(n){case"{":return e.object();case"[":return e.array();case'"':return e.string();case"t":return e.keyword(!0);case"f":return e.keyword(!1);case"n":return e.keyword(null)}throw new A('Unexpected character: "'+n+'" at: '+r)},node:function(t,r,e,n,o){return new Node(r,n,t?null:T(this.source,e,n),o)},object:function(){for(var t,r,e,n=this.source,o=this.index+1,i=!1,a={},u={},c=!1;o<n.length;){if(o=this.until(['"',"}"],o),"}"===M(n,o)&&!i){o++,c=!0;break}if(r=(t=this.fork(o).string()).value,o=this.until([":"],o=t.end)+1,o=this.skip(D,o),t=this.fork(o).parse(),m(u,r,t),m(a,r,t.value),o=this.until([",","}"],t.end),","===(e=M(n,o)))i=!0,o++;else if("}"===e){o++,c=!0;break}}if(!c)throw new A("Unterminated object at: "+o);return this.node(1,a,this.index,o,u)},array:function(){for(var t,r=this.source,e=this.index+1,n=!1,o=[],i=[],a=!1;e<r.length;){if(e=this.skip(D,e),"]"===M(r,e)&&!n){e++,a=!0;break}if(t=this.fork(e).parse(),P(i,t),P(o,t.value),e=this.until([",","]"],t.end),","===M(r,e))n=!0,e++;else if("]"===M(r,e)){e++,a=!0;break}}if(!a)throw new A("Unterminated array at: "+e);return this.node(1,o,this.index,e,i)},string:function(){var t=this.index,r=w(this.source,this.index+1);return this.node(0,r.value,t,r.end)},number:function(){var t,r=this.source,e=this.index,n=e;if("-"===M(r,n)&&n++,"0"===M(r,n))n++;else{if(!k(C,M(r,n)))throw new A("Failed to parse number at: "+n);n=this.skip(j,n+1)}if("."===M(r,n)&&(t=n+1)===(n=this.skip(j,t)))throw new A("Failed to parse number's fraction at: "+n);if(("e"===M(r,n)||"E"===M(r,n))&&(n++,"+"!==M(r,n)&&"-"!==M(r,n)||n++,n===(n=this.skip(j,n))))throw new A("Failed to parse number's exponent value at: "+n);return this.node(0,E(T(r,e,n)),e,n)},keyword:function(t){var r=""+t,e=this.index,n=e+r.length;if(T(this.source,e,n)!==r)throw new A("Failed to parse value at: "+e);return this.node(0,t,e,n)},skip:function(t,r){for(var e=this.source;r<e.length&&k(t,M(e,r));r++);return r},until:function(t,r){var e,n;for(r=this.skip(D,r),e=M(this.source,r),n=0;n<t.length;n++)if(t[n]===e)return r;throw new A('Unexpected character: "'+e+'" at: '+r)}},o=b(function(){var t,r="9007199254740993";return I(r,function(r,e,n){t=n.source}),t!==r}),i=x&&!b(function(){return 1/I("-0 \t")!==-Infinity}),a({target:"JSON",stat:!0,forced:o},{parse:function parse(t,r){return i&&!h(r)?I(t):function(t,r){var e,n,o,i;if(t=d(t),o=(n=(e=new Context(t,0)).parse()).value,(i=e.skip(D,n.end))<t.length)throw new A('Unexpected extra character: "'+M(t,i)+'" after the parsed data at: '+i);return h(r)?internalize({"":o},"",r,n):o}(t,r)}})},function(t,r,e){var n=e(3),o=e(303),i=e(98),a=e(23),u=e(14),c=e(68),f=e(90),s=e(51).set,l=SyntaxError,h=a("JSON","parse"),p=a("Object","create"),g=a("Object","freeze"),v=u("".charAt),d="Unacceptable as raw JSON",isWhitespace=function(t){return" "===t||"\t"===t||"\n"===t||"\r"===t};n({target:"JSON",stat:!0,forced:!i},{rawJSON:function rawJSON(t){var r,e,n=c(t);if(""===n||isWhitespace(v(n,0))||isWhitespace(v(n,n.length-1)))throw new l(d);if("object"==typeof(r=h(n))&&null!==r)throw new l(d);return e=p(null),s(e,{type:"RawJSON"}),f(e,"rawJSON",n),o?g(e):e}})},function(t,r,e){var n=e(7);t.exports=!n(function(){return Object.isExtensible(Object.preventExtensions({}))})},function(t,r,e){var n=e(4);e(82)(n.JSON,"JSON",!0)},function(t,r,e){e(306)},function(r,e,n){n(307)("Map",function(r){return function Map(){return r(this,arguments.length?arguments[0]:t)}},n(311))},function(r,e,n){var o=n(3),i=n(4),a=n(14),u=n(67),c=n(47),f=n(308),s=n(137),l=n(216),h=n(21),p=n(17),g=n(20),v=n(7),d=n(172),y=n(82),m=n(124);r.exports=function(r,e,n){var b,w,x,S,E,A=-1!==r.indexOf("Map"),I=-1!==r.indexOf("Weak"),O=A?"set":"add",R=i[r],M=R&&R.prototype,T=R,k={},fixMethod=function(r){var e=a(M[r]);c(M,r,"add"===r?function add(t){return e(this,0===t?0:t),this}:"delete"===r?function(t){return!(I&&!g(t))&&e(this,0===t?0:t)}:"get"===r?function get(r){return I&&!g(r)?t:e(this,0===r?0:r)}:"has"===r?function has(t){return!(I&&!g(t))&&e(this,0===t?0:t)}:function set(t,r){return e(this,0===t?0:t,r),this})};return u(r,!h(R)||!(I||M.forEach&&!v(function(){(new R).entries().next()})))?(T=n.getConstructor(e,r,A,O),f.enable()):u(r,!0)&&(w=(b=new T)[O](I?{}:-0,1)!==b,x=v(function(){b.has(1)}),S=d(function(t){new R(t)}),E=!I&&v(function(){for(var t=new R,r=5;r--;)t[O](r,r);return!t.has(-0)}),S||((T=e(function(t,r){l(t,M);var e=m(new R,t,T);return p(r)||s(r,e[O],{that:e,AS_ENTRIES:A}),e})).prototype=M,M.constructor=T),(x||E)&&(fixMethod("delete"),fixMethod("has"),A&&fixMethod("get")),(E||w)&&fixMethod(O),I&&M.clear&&delete M.clear),k[r]=T,o({global:!0,constructor:!0,forced:T!==R},k),y(T,r),I||n.setStrong(T,r,A),T}},function(t,r,e){var n=e(3),o=e(14),i=e(54),a=e(20),u=e(38),c=e(44).f,f=e(57),s=e(75),l=e(309),h=e(40),p=e(303),g=!1,v=h("meta"),d=0,setMetadata=function(t){c(t,v,{value:{objectID:"O"+d++,weakData:{}}})},y=t.exports={enable:function(){var t,r,e;y.enable=function(){},g=!0,t=f.f,r=o([].splice),(e={})[v]=1,t(e).length&&(f.f=function(e){var n,o,i=t(e);for(n=0,o=i.length;n<o;n++)if(i[n]===v){r(i,n,1);break}return i},n({target:"Object",stat:!0,forced:!0},{getOwnPropertyNames:s.f}))},fastKey:function(t,r){if(!a(t))return"symbol"==typeof t?t:("string"==typeof t?"S":"P")+t;if(!u(t,v)){if(!l(t))return"F";if(!r)return"E";setMetadata(t)}return t[v].objectID},getWeakData:function(t,r){if(!u(t,v)){if(!l(t))return!0
;if(!r)return!1;setMetadata(t)}return t[v].weakData},onFreeze:function(t){return p&&g&&l(t)&&!u(t,v)&&setMetadata(t),t}};i[v]=!0},function(t,r,e){var n=e(7),o=e(20),i=e(15),a=e(310),u=Object.isExtensible,c=n(function(){u(1)});t.exports=c||a?function isExtensible(t){return!!o(t)&&(!a||"ArrayBuffer"!==i(t))&&(!u||u(t))}:u},function(t,r,e){var n=e(7);t.exports=n(function(){if("function"==typeof ArrayBuffer){var t=new ArrayBuffer(8);Object.isExtensible(t)&&Object.defineProperty(t,"a",{value:8})}})},function(r,e,n){var o=n(71),i=n(77),a=n(215),u=n(84),c=n(216),f=n(17),s=n(137),l=n(177),h=n(180),p=n(201),g=n(6),v=n(308).fastKey,d=n(51),y=d.set,m=d.getterFor;r.exports={getConstructor:function(r,e,n,l){var h=r(function(t,r){c(t,p),y(t,{type:e,index:o(null),first:null,last:null,size:0}),g||(t.size=0),f(r)||s(r,t[l],{that:t,AS_ENTRIES:n})}),p=h.prototype,d=m(e),define=function(t,r,e){var n,o,i=d(t),a=getEntry(t,r);return a?a.value=e:(i.last=a={index:o=v(r,!0),key:r,value:e,previous:n=i.last,next:null,removed:!1},i.first||(i.first=a),n&&(n.next=a),g?i.size++:t.size++,"F"!==o&&(i.index[o]=a)),t},getEntry=function(t,r){var e,n=d(t),o=v(r);if("F"!==o)return n.index[o];for(e=n.first;e;e=e.next)if(e.key===r)return e};return a(p,{clear:function clear(){for(var t=d(this),r=t.first;r;)r.removed=!0,r.previous&&(r.previous=r.previous.next=null),r=r.next;t.first=t.last=null,t.index=o(null),g?t.size=0:this.size=0},"delete":function(t){var r,e,n=this,o=d(n),i=getEntry(n,t);return i&&(r=i.next,e=i.previous,delete o.index[i.index],i.removed=!0,e&&(e.next=r),r&&(r.previous=e),o.first===i&&(o.first=r),o.last===i&&(o.last=e),g?o.size--:n.size--),!!i},forEach:function forEach(r){for(var e,n=d(this),o=u(r,arguments.length>1?arguments[1]:t);e=e?e.next:n.first;)for(o(e.value,e.key,this);e&&e.removed;)e=e.previous},has:function has(t){return!!getEntry(this,t)}}),a(p,n?{get:function get(t){var r=getEntry(this,t);return r&&r.value},set:function set(t,r){return define(this,0===t?0:t,r)}}:{add:function add(t){return define(this,t=0===t?0:t,t)}}),g&&i(p,"size",{configurable:!0,get:function(){return d(this).size}}),h},setStrong:function(r,e,n){var o=e+" Iterator",i=m(e),a=m(o);l(r,e,function(t,r){y(this,{type:o,target:t,state:i(t),kind:r,last:null})},function(){for(var r=a(this),e=r.kind,n=r.last;n&&n.removed;)n=n.previous;return r.target&&(r.last=n=n?n.next:r.state.first)?h("keys"===e?n.key:"values"===e?n.value:[n.key,n.value],!1):(r.target=null,h(t,!0))},n?"entries":"values",!n,!0),p(e)}}},function(t,r,e){var n=e(3),o=e(14),i=e(30),a=e(16),u=e(137),c=e(148),f=e(313),s=e(36),l=e(7),h=f.Map,p=f.has,g=f.get,v=f.set,d=o([].push),y=s||l(function(){return 1!==h.groupBy("ab",function(t){return t}).get("a").length});n({target:"Map",stat:!0,forced:s||y},{groupBy:function groupBy(t,r){var e,n;return a(t),i(r),e=new h,n=0,u(t,function(t){c(n);var o=r(t,n++);p(e,o)?d(g(e,o),t):v(e,o,[t])}),e}})},function(t,r,e){var n=e(14),o=Map.prototype;t.exports={Map:Map,set:n(o.set),get:n(o.get),has:n(o.has),remove:n(o["delete"]),proto:o}},function(t,r,e){var n=e(3),o=e(313),i=e(36),a=o.get,u=o.has,c=o.set;n({target:"Map",proto:!0,real:!0,forced:i},{getOrInsert:function getOrInsert(t,r){return u(this,t)?a(this,t):(c(this,t,r),r)}})},function(t,r,e){var n=e(3),o=e(30),i=e(313),a=e(36),u=i.get,c=i.has,f=i.set;n({target:"Map",proto:!0,real:!0,forced:a},{getOrInsertComputed:function getOrInsertComputed(t,r){var e,n=c(this,t);return o(r),n?u(this,t):(0===t&&1/t===-Infinity&&(t=0),e=r(t),f(this,t,e),e)}})},function(t,r,e){var n=e(3),o=e(317),i=Math.acosh,a=Math.log,u=Math.sqrt,c=Math.LN2;n({target:"Math",stat:!0,forced:!i||710!==Math.floor(i(Number.MAX_VALUE))||i(Infinity)!==Infinity},{acosh:function acosh(t){var r=+t;return r<1?NaN:r>94906265.62425156?a(r)+c:o(r-1+u(r-1)*u(r+1))}})},function(t,r,e){var n=Math.log;t.exports=Math.log1p||function log1p(t){var r,e=+t;return e>-1e-8&&e<1e-8?e-e*e/2:1===(r=1+e)?e:e===r-1?n(r):e*n(r)/(r-1)}},function(t,r,e){var n=e(3),o=e(317),i=Math.asinh,a=Math.abs,u=Math.log,c=Math.sqrt,f=Math.LN2;n({target:"Math",stat:!0,forced:!(i&&1/i(0)>0&&a(i(1e-8)-1e-8)<1e-16)},{asinh:function asinh(t){var r=+t;return isFinite(r)&&0!==r?r<0?-asinh(-r):r>94906265.62425156?u(r)+f:r<1e-8?r:o(r+r*r/(1+c(r*r+1))):r}})},function(t,r,e){var n=e(3),o=e(317),i=Math.atanh;n({target:"Math",stat:!0,forced:!(i&&1/i(-0)<0)},{atanh:function atanh(t){var r=+t;return 0===r?r:o(2*r/(1-r))/2}})},function(t,r,e){var n=e(3),o=e(220),i=Math.cbrt,a=Math.abs,u=Math.pow;n({target:"Math",stat:!0,forced:!i||3!==i(27)||4!==i(64)},{cbrt:function cbrt(t){var r=+t,e=o(r)*u(a(r),1/3);return 0!==r&&isFinite(r)?(2*e+r/(e*e))/3:e}})},function(t,r,e){var n=e(3),o=Math.floor,i=Math.log,a=Math.LOG2E;n({target:"Math",stat:!0},{clz32:function clz32(t){var r=t>>>0;return r?31-o(i(r+.5)*a):32}})},function(t,r,e){var n=e(3),o=e(323),i=Math.cosh,a=Math.abs,u=Math.E;n({target:"Math",stat:!0,forced:!i||i(710)===Infinity},{cosh:function cosh(t){var r=o(a(t)-1)+1;return(r+1/(r*u*u))*(u/2)}})},function(t,r,e){var n=Math.expm1,o=Math.exp;t.exports=!n||n(10)>22025.465794806718||n(10)<22025.465794806718||-2e-17!==n(-2e-17)?function expm1(t){var r=+t;return 0===r?r:r>-1e-6&&r<1e-6?r+r*r/2:o(r)-1}:n},function(t,r,e){var n=e(3),o=e(323);n({target:"Math",stat:!0,forced:o!==Math.expm1},{expm1:o})},function(t,r,e){e(3)({target:"Math",stat:!0},{fround:e(218)})},function(t,r,e){var n=e(3),o=e(219);n({target:"Math",stat:!0},{f16round:function f16round(t){return o(t,.0009765625,65504,6103515625e-14)}})},function(t,r,e){var n=e(3),o=Math.hypot,i=Math.abs,a=Math.sqrt;n({target:"Math",stat:!0,arity:2,forced:!!o&&o(Infinity,NaN)!==Infinity},{hypot:function hypot(t,r){for(var e,n,o=0,u=0,c=arguments.length,f=0;u<c;)f<(e=i(arguments[u++]))?(o=o*(n=f/e)*n+1,f=e):o+=e>0?(n=e/f)*n:e;return f===Infinity?Infinity:f*a(o)}})},function(t,r,e){var n=e(3),o=e(7),i=Math.imul;n({target:"Math",stat:!0,forced:o(function(){return-5!==i(4294967295,5)||2!==i.length})},{imul:function imul(t,r){var e=65535,n=+t,o=+r,i=e&n,a=e&o;return 0|i*a+((e&n>>>16)*a+i*(e&o>>>16)<<16>>>0)}})},function(t,r,e){e(3)({target:"Math",stat:!0},{log10:e(330)})},function(t,r,e){var n=Math.log,o=Math.LOG10E;t.exports=Math.log10||function log10(t){return n(t)*o}},function(t,r,e){e(3)({target:"Math",stat:!0},{log1p:e(317)})},function(t,r,e){e(3)({target:"Math",stat:!0},{log2:e(231)})},function(t,r,e){e(3)({target:"Math",stat:!0},{sign:e(220)})},function(t,r,e){var n=e(3),o=e(7),i=e(323),a=Math.abs,u=Math.exp,c=Math.E;n({target:"Math",stat:!0,forced:o(function(){return-2e-17!==Math.sinh(-2e-17)})},{sinh:function sinh(t){var r=+t;return a(r)<1?(i(r)-i(-r))/2:(u(r-1)-u(-r-1))*(c/2)}})},function(t,r,e){var n=e(3),o=e(14),i=e(137),a=e(7),u=e(140),c=e(119),f=e(33),s=RangeError,l=TypeError,h=Infinity,p=NaN,g=Math.sumPrecise,v=Math.abs,d=Math.pow,y=o([].push),m=f("iterator"),b=d(2,1023),w=d(2,53)-1,x=Number.MAX_VALUE,S=d(2,971),E={},A={},I={},O={},R={},M=a(function(){if(-1!==g([-1])||g([-x])!==-x)return!0;if(!c)return!1;try{return g(c([1],{})),!0}catch(r){}try{var t={};return t[m]=function(){return this},g(c(u([1]),t)),!0}catch(r){}}),twosum=function(t,r){var e=t+r;return{hi:e,lo:r-(e-t)}};n({target:"Math",stat:!0,forced:M},{sumPrecise:function sumPrecise(t){var r,e,n,o,a,u,c,f,g,d,m,M,T,k,P=[],j=0,C=O;switch(i(t,function(t){if(++j>w)throw new s("Maximum allowed index exceeded");if("number"!=typeof t)throw new l("Value is not a number");C!==E&&(t!=t?C=E:t===h?C=C===A?E:I:t===-h?C=C===I?E:A:0===t&&1/t!==h||C!==O&&C!==R||(C=R,y(P,t)))}),C){case E:return p;case A:return-h;case I:return h;case O:return-0}for(r=[],e=0,g=0;g<P.length;g++){for(n=P[g],d=0,m=0;m<r.length;m++)o=r[m],v(n)<v(o)&&(f=n,n=o,o=f),c=(a=twosum(n,o)).lo,v(u=a.hi)===h&&(e+=M=u===h?1:-1,v(n=n-M*b-M*b)<v(o)&&(f=n,n=o,o=f),u=(a=twosum(n,o)).hi,c=a.lo),0!==c&&(r[d++]=c),n=u;r.length=d,0!==n&&y(r,n)}if(T=r.length-1,u=0,c=0,0!==e){if(k=T>=0?r[T]:0,T--,v(e)>1||e>0&&k>0||e<0&&k<0)return e>0?h:-h;if(c=(a=twosum(e*b,k/2)).lo,c*=2,v(2*(u=a.hi))===h)return u>0?u===b&&c===-S/2&&T>=0&&r[T]<0?x:h:u===-b&&c===S/2&&T>=0&&r[T]>0?-x:-h;0!==c&&(r[++T]=c,c=0),u*=2}for(;T>=0&&(u=(a=twosum(u,r[T--])).hi,0===(c=a.lo)););return T>=0&&(c<0&&r[T]<0||c>0&&r[T]>0)&&(o=2*c)===(n=u+o)-u&&(u=n),u}})},function(t,r,e){var n=e(3),o=e(323),i=Math.exp;n({target:"Math",stat:!0},{tanh:function tanh(t){var r=+t,e=o(r),n=o(-r);return e===Infinity?1:n===Infinity?-1:(e-n)/(i(r)+i(-r))}})},function(t,r,e){e(82)(Math,"Math",!0)},function(t,r,e){e(3)({target:"Math",stat:!0},{trunc:e(62)})},function(t,r,e){var n,o=e(3),i=e(36),a=e(6),u=e(4),c=e(80),f=e(14),s=e(67),l=e(38),h=e(124),p=e(24),g=e(22),v=e(19),d=e(7),y=e(57).f,m=e(5).f,b=e(44).f,w=e(96),x=e(340).trim,S="Number",E=u[S],A=c[S],I=E.prototype,O=u.TypeError,R=f("".slice),M=f("".charCodeAt),toNumber=function(t){var r,e,n,o,i,a,u,c,f=v(t,"number");if(g(f))throw new O("Cannot convert a Symbol value to a number");if("string"==typeof f&&f.length>2)if(f=x(f),43===(r=M(f,0))||45===r){if(88===(e=M(f,2))||120===e)return NaN}else if(48===r){switch(M(f,1)){case 66:case 98:n=2,o=49;break;case 79:case 111:n=8,o=55;break;default:return+f}for(a=(i=R(f,2)).length,u=0;u<a;u++)if((c=M(i,u))<48||c>o)return NaN;return parseInt(i,n)}return+f},T=s(S,!E(" 0o1")||!E("0b1")||E("+0x1")),k=function Number(t){var r,e=arguments.length<1?0:E(function(t){var r=v(t,"number");return"bigint"==typeof r?r:toNumber(r)}(t));return p(I,r=this)&&d(function(){w(r)})?h(Object(e),this,k):e};k.prototype=I,T&&!i&&(I.constructor=k),o({global:!0,constructor:!0,wrap:!0,forced:T},{Number:k}),n=function(t,r){for(var e,n=a?y(r):"MAX_VALUE,MIN_VALUE,NaN,NEGATIVE_INFINITY,POSITIVE_INFINITY,EPSILON,MAX_SAFE_INTEGER,MIN_SAFE_INTEGER,isFinite,isInteger,isNaN,isSafeInteger,parseFloat,parseInt,fromString,range".split(","),o=0;n.length>o;o++)l(r,e=n[o])&&!l(t,e)&&b(t,e,m(r,e))},i&&A&&n(c[S],A),(T||i)&&n(c[S],E)},function(t,r,e){var n=e(14),o=e(16),i=e(68),a=e(341),u=n("".replace),c=RegExp("^["+a+"]+"),f=RegExp("(^|[^"+a+"])["+a+"]+$"),createMethod=function(t){return function(r){var e=i(o(r));return 1&t&&(e=u(e,c,"")),2&t&&(e=u(e,f,"$1")),e}};t.exports={start:createMethod(1),end:createMethod(2),trim:createMethod(3)}},function(t,r,e){t.exports="\t\n\x0B\f\r Â áš€â€€â€â€‚â€ƒâ€„â€…â€†â€‡â€ˆâ€‰â€Šâ€¯âŸã€€\u2028\u2029\ufeff"},function(t,r,e){e(3)({target:"Number",stat:!0,nonConfigurable:!0,nonWritable:!0},{EPSILON:Math.pow(2,-52)})},function(t,r,e){e(3)({target:"Number",stat:!0},{isFinite:e(344)})},function(t,r,e){var n=e(4).isFinite;t.exports=Number.isFinite||function isFinite(t){return"number"==typeof t&&n(t)}},function(t,r,e){e(3)({target:"Number",stat:!0},{isInteger:e(269)})},function(t,r,e){e(3)({target:"Number",stat:!0},{isNaN:function isNaN(t){return t!=t}})},function(t,r,e){var n=e(3),o=e(269),i=Math.abs;n({target:"Number",stat:!0},{isSafeInteger:function isSafeInteger(t){return o(t)&&i(t)<=9007199254740991}})},function(t,r,e){e(3)({target:"Number",stat:!0,nonConfigurable:!0,nonWritable:!0},{MAX_SAFE_INTEGER:9007199254740991})},function(t,r,e){e(3)({target:"Number",stat:!0,nonConfigurable:!0,nonWritable:!0},{MIN_SAFE_INTEGER:-9007199254740991})},function(t,r,e){var n=e(3),o=e(351);n({target:"Number",stat:!0,forced:Number.parseFloat!==o},{parseFloat:o})},function(t,r,e){var n=e(4),o=e(7),i=e(14),a=e(68),u=e(340).trim,c=e(341),f=i("".charAt),s=n.parseFloat,l=n.Symbol,h=l&&l.iterator,p=1/s(c+"-0")!==-Infinity||h&&!o(function(){s(Object(h))});t.exports=p?function parseFloat(t){var r=u(a(t)),e=s(r);return 0===e&&"-"===f(r,0)?-0:e}:s},function(t,r,e){var n=e(3),o=e(353);n({target:"Number",stat:!0,forced:Number.parseInt!==o},{parseInt:o})},function(t,r,e){var n=e(4),o=e(7),i=e(14),a=e(68),u=e(340).trim,c=e(341),f=n.parseInt,s=n.Symbol,l=s&&s.iterator,h=/^[+-]?0x/i,p=i(h.exec),g=8!==f(c+"08")||22!==f(c+"0x16")||l&&!o(function(){f(Object(l))});t.exports=g?function parseInt(t,r){var e=u(a(t));return f(e,r>>>0||(p(h,e)?16:10))}:f},function(r,e,n){var o=n(3),i=n(14),a=n(61),u=n(96),c=n(249),f=n(330),s=n(7),l=RangeError,h=String,p=isFinite,g=Math.abs,v=Math.floor,d=Math.pow,y=Math.round,m=i(1.1.toExponential),b=i(c),w=i("".slice),x=d(10,308),S="-6.9000e-11"===m(-69e-12,4)&&"1.25e+0"===m(1.255,2)&&"1.235e+4"===m(12345,3)&&"3e+1"===m(25,0);o({target:"Number",proto:!0,forced:!S||!(s(function(){m(1,Infinity)})&&s(function(){m(1,-Infinity)}))||!!s(function(){m(Infinity,Infinity),m(NaN,Infinity)})},{toExponential:function toExponential(r){var e,n,o,i,c,s,E,A,I,O=u(this);if(r===t)return m(O);if(e=a(r),!p(O))return String(O);if(e<0||e>20)throw new l("Incorrect fraction digits");return S?m(O,e):(n="",O<0&&(n="-",O=-O),0===O?(i=0,o=b("0",e+1)):(E=f(O),(I=e-(i=v(E))>=308?O*x*d(10,e-i-308):O/d(10,i-e))-(A=y(I))>=.5&&(A+=1),A>=d(10,e+1)&&(A/=10,i+=1),o=h(A)),0!==e&&(o=w(o,0,1)+"."+w(o,1)),0===i?(c="+",s="0"):(c=i>0?"+":"-",s=h(g(i))),n+(o+="e"+c+s))}})},function(t,r,e){var n=e(3),o=e(14),i=e(61),a=e(96),u=e(249),c=e(7),f=RangeError,s=String,l=Math.floor,h=o(u),p=o("".slice),g=o(1.1.toFixed),pow=function(t,r,e){return 0===r?e:r%2==1?pow(t,r-1,e*t):pow(t*t,r/2,e)},multiply=function(t,r,e){for(var n=-1,o=e;++n<6;)t[n]=(o+=r*t[n])%1e7,o=l(o/1e7)},divide=function(t,r){for(var e=6,n=0;--e>=0;)t[e]=l((n+=t[e])/r),n=n%r*1e7},dataToString=function(t){for(var r,e=6,n="";--e>=0;)""===n&&0!==e&&0===t[e]||(r=s(t[e]),n=""===n?r:n+h("0",7-r.length)+r);return n};n({target:"Number",proto:!0,forced:c(function(){return"0.000"!==g(8e-5,3)||"1"!==g(.9,0)||"1.25"!==g(1.255,2)||"1000000000000000128"!==g(0xde0b6b3a7640080,0)})||!c(function(){g({})})},{toFixed:function toFixed(t){var r,e,n,o,u=a(this),c=i(t),l=[0,0,0,0,0,0],g="",v="0";if(c<0||c>20)throw new f("Incorrect fraction digits");if(u!=u)return"NaN";if(u<=-1e21||u>=1e21)return s(u);if(u<0&&(g="-",u=-u),u>1e-21)if(e=(r=function(t){for(var r=0,e=t;e>=4096;)r+=12,e/=4096;for(;e>=2;)r+=1,e/=2;return r}(u*pow(2,69,1))-69)<0?u*pow(2,-r,1):u/pow(2,r,1),e*=4503599627370496,(r=52-r)>0){for(multiply(l,0,e),n=c;n>=7;)multiply(l,1e7,0),n-=7;for(multiply(l,pow(10,n,1),0),n=r-1;n>=23;)divide(l,1<<23),n-=23;divide(l,1<<n),multiply(l,1,1),divide(l,2),v=dataToString(l)}else multiply(l,0,e),multiply(l,1<<-r,0),v=dataToString(l)+h("0",c);return c>0?g+((o=v.length)<=c?"0."+h("0",c-o)+v:p(v,0,o-c)+"."+p(v,o-c)):g+v}})},function(r,e,n){var o=n(3),i=n(14),a=n(7),u=n(96),c=i(1.1.toPrecision);o({target:"Number",proto:!0,forced:a(function(){return"1"!==c(1,t)})||!a(function(){c({})})},{toPrecision:function toPrecision(r){return r===t?c(u(this)):c(u(this),r)}})},function(t,r,e){var n=e(3),o=e(358);n({target:"Object",stat:!0,arity:2,forced:Object.assign!==o},{assign:o})},function(t,r,e){var n=e(6),o=e(14),i=e(8),a=e(7),u=e(73),c=e(66),f=e(10),s=e(39),l=e(13),h=Object.assign,p=Object.defineProperty,g=o([].concat);t.exports=!h||a(function(){var t,r,e,o;return!(!n||1===h({b:1},h(p({},"a",{enumerable:!0,get:function(){p(this,"b",{value:3,enumerable:!1})}}),{b:2})).b)||(r={},o="abcdefghijklmnopqrst",(t={})[e=Symbol("assign detection")]=7,o.split("").forEach(function(t){r[t]=t}),7!==h({},t)[e]||u(h({},r)).join("")!==o)})?function assign(t,r){for(var e,o,a,h,p,v=s(t),d=arguments.length,y=1,m=c.f,b=f.f;d>y;)for(e=l(arguments[y++]),a=(o=m?g(u(e),m(e)):u(e)).length,h=0;a>h;)p=o[h++],n&&!i(b,e,p)||(v[p]=e[p]);return v}:h},function(t,r,e){e(3)({target:"Object",stat:!0,sham:!e(6)},{create:e(71)})},function(t,r,e){var n=e(3),o=e(6),i=e(361),a=e(30),u=e(39),c=e(44);o&&n({target:"Object",proto:!0,forced:i},{__defineGetter__:function __defineGetter__(t,r){c.f(u(this),t,{get:a(r),enumerable:!0,configurable:!0})}})},function(t,r,e){var n=e(36),o=e(4),i=e(7),a=e(199);t.exports=n||!i(function(){if(!(a&&a<535)){var t=Math.random();__defineSetter__.call(null,t,function(){}),delete o[t]}})},function(t,r,e){var n=e(3),o=e(6),i=e(72).f;n({target:"Object",stat:!0,forced:Object.defineProperties!==i,sham:!o},{defineProperties:i})},function(t,r,e){var n=e(3),o=e(6),i=e(44).f;n({target:"Object",stat:!0,forced:Object.defineProperty!==i,sham:!o},{defineProperty:i})},function(t,r,e){var n=e(3),o=e(6),i=e(361),a=e(30),u=e(39),c=e(44);o&&n({target:"Object",proto:!0,forced:i},{__defineSetter__:function __defineSetter__(t,r){c.f(u(this),t,{set:a(r),enumerable:!0,configurable:!0})}})},function(t,r,e){var n=e(3),o=e(366).entries;n({target:"Object",stat:!0},{entries:function entries(t){return o(t)}})},function(t,r,e){var n=e(6),o=e(7),i=e(14),a=e(135),u=e(73),c=e(12),f=i(e(10).f),s=i([].push),l=n&&o(function(){var t=Object.create(null);return t[2]=2,!f(t,2)}),createMethod=function(t){return function(r){for(var e,o=c(r),i=u(o),h=l&&null===a(o),p=i.length,g=0,v=[];p>g;)e=i[g++],n&&!(h?e in o:f(o,e))||s(v,t?[e,o[e]]:o[e]);return v}};t.exports={entries:createMethod(!0),values:createMethod(!1)}},function(t,r,e){var n=e(3),o=e(303),i=e(7),a=e(20),u=e(308).onFreeze,c=Object.freeze;n({target:"Object",stat:!0,forced:i(function(){c(1)}),sham:!o},{freeze:function freeze(t){return c&&a(t)?c(u(t)):t}})},function(t,r,e){var n=e(3),o=e(137),i=e(90);n({target:"Object",stat:!0},{fromEntries:function fromEntries(t){var r={};return o(t,function(t,e){i(r,t,e)},{AS_ENTRIES:!0}),r}})},function(t,r,e){var n=e(3),o=e(7),i=e(12),a=e(5).f,u=e(6);n({target:"Object",stat:!0,forced:!u||o(function(){a(1)}),sham:!u},{getOwnPropertyDescriptor:function getOwnPropertyDescriptor(t,r){return a(i(t),r)}})},function(r,e,n){var o=n(3),i=n(6),a=n(56),u=n(12),c=n(5),f=n(90);o({target:"Object",stat:!0,sham:!i},{getOwnPropertyDescriptors:function getOwnPropertyDescriptors(r){for(var e,n,o=u(r),i=c.f,s=a(o),l={},h=0;s.length>h;)(n=i(o,e=s[h++]))!==t&&f(l,e,n);return l}})},function(t,r,e){var n=e(3),o=e(7),i=e(75).f;n({target:"Object",stat:!0,forced:o(function(){return!Object.getOwnPropertyNames(1)})},{getOwnPropertyNames:i})},function(t,r,e){var n=e(3),o=e(7),i=e(39),a=e(135),u=e(136);n({target:"Object",stat:!0,forced:o(function(){a(1)}),sham:!u},{getPrototypeOf:function getPrototypeOf(t){return a(i(t))}})},function(t,r,e){var n=e(3),o=e(90),i=e(23),a=e(14),u=e(30),c=e(16),f=e(18),s=e(137),l=e(148),h=e(7),p=Object.groupBy,g=i("Object","create"),v=a([].push);n({target:"Object",stat:!0,forced:!p||h(function(){return 1!==p("ab",function(t){return t}).a.length})},{groupBy:function groupBy(t,r){var e,n;return c(t),u(r),e=g(null),n=0,s(t,function(t){l(n);var i=f(r(t,n++));i in e?v(e[i],t):o(e,i,[t])}),e}})},function(t,r,e){e(3)({target:"Object",stat:!0},{hasOwn:e(38)})},function(t,r,e){e(3)({target:"Object",stat:!0},{is:e(376)})},function(t,r,e){t.exports=Object.is||function is(t,r){return t===r?0!==t||1/t==1/r:t!=t&&r!=r}},function(t,r,e){var n=e(3),o=e(309);n({target:"Object",stat:!0,forced:Object.isExtensible!==o},{isExtensible:o})},function(t,r,e){var n=e(3),o=e(7),i=e(20),a=e(15),u=e(310),c=Object.isFrozen;n({target:"Object",stat:!0,forced:u||o(function(){c(1)})},{isFrozen:function isFrozen(t){return!i(t)||!(!u||"ArrayBuffer"!==a(t))||!!c&&c(t)}})},function(t,r,e){var n=e(3),o=e(7),i=e(20),a=e(15),u=e(310),c=Object.isSealed;n({target:"Object",stat:!0,forced:u||o(function(){c(1)})},{isSealed:function isSealed(t){return!i(t)||!(!u||"ArrayBuffer"!==a(t))||!!c&&c(t)}})},function(t,r,e){var n=e(3),o=e(39),i=e(73);n({target:"Object",stat:!0,forced:e(7)(function(){i(1)})},{keys:function keys(t){return i(o(t))}})},function(t,r,e){var n=e(3),o=e(6),i=e(361),a=e(39),u=e(18),c=e(135),f=e(5).f;o&&n({target:"Object",proto:!0,forced:i},{__lookupGetter__:function __lookupGetter__(t){var r,e=a(this),n=u(t);do{if(r=f(e,n))return r.get}while(e=c(e))}})},function(t,r,e){var n=e(3),o=e(6),i=e(361),a=e(39),u=e(18),c=e(135),f=e(5).f;o&&n({target:"Object",proto:!0,forced:i},{__lookupSetter__:function __lookupSetter__(t){var r,e=a(this),n=u(t);do{if(r=f(e,n))return r.set}while(e=c(e))}})},function(t,r,e){var n=e(3),o=e(20),i=e(308).onFreeze,a=e(303),u=e(7),c=Object.preventExtensions;n({target:"Object",stat:!0,forced:u(function(){c(1)}),sham:!a},{preventExtensions:function preventExtensions(t){return c&&o(t)?c(i(t)):t}})},function(t,r,e){var n=e(6),o=e(77),i=e(20),a=e(122),u=e(39),c=e(16),f=Object.getPrototypeOf,s=Object.setPrototypeOf,l=Object.prototype,h="__proto__";if(n&&f&&s&&{}[h]!==l)try{o(l,h,{configurable:!0,get:function __proto__(){return f(u(this))},set:function __proto__(t){var r=c(this);a(t)&&i(r)&&s(r,t)}})}catch(p){}},function(t,r,e){var n=e(3),o=e(20),i=e(308).onFreeze,a=e(303),u=e(7),c=Object.seal;n({target:"Object",stat:!0,forced:u(function(){c(1)}),sham:!a},{seal:function seal(t){return c&&o(t)?c(i(t)):t}})},function(t,r,e){e(3)({target:"Object",stat:!0},{setPrototypeOf:e(119)})},function(t,r,e){var n=e(70),o=e(47),i=e(388);n||o(Object.prototype,"toString",i,{unsafe:!0})},function(t,r,e){var n=e(70),o=e(69);t.exports=n?{}.toString:function toString(){return"[object "+o(this)+"]"}},function(t,r,e){var n=e(3),o=e(366).values;n({target:"Object",stat:!0},{values:function values(t){return o(t)}})},function(t,r,e){var n=e(3),o=e(351);n({global:!0,forced:parseFloat!==o},{parseFloat:o})},function(t,r,e){var n=e(3),o=e(353);n({global:!0,forced:parseInt!==o},{parseInt:o})},function(t,r,e){e(393),e(409),e(411),e(412),e(413),e(414)},function(r,e,n){var o,i,a,u,c=n(3),f=n(36),s=n(189),l=n(4),h=n(80),p=n(8),g=n(47),v=n(119),d=n(82),y=n(201),m=n(30),b=n(21),w=n(20),x=n(216),S=n(394),E=n(396).set,A=n(399),I=n(404),O=n(405),R=n(401),M=n(51),T=n(406),k=n(407),P=n(408),j="Promise",C=k.CONSTRUCTOR,N=k.REJECTION_EVENT,D=k.SUBCLASSING,U=M.getterFor(j),_=M.set,L=T&&T.prototype,B=T,z=L,W=l.TypeError,V=l.document,H=l.process,K=P.f,G=K,q=!!(V&&V.createEvent&&l.dispatchEvent),J="unhandledrejection",isThenable=function(t){var r;return!(!w(t)||!b(r=t.then))&&r},callReaction=function(t,r){var e,n,o,i=r.value,a=1===r.state,u=a?t.ok:t.fail,c=t.resolve,f=t.reject,s=t.domain;try{u?(a||(2===r.rejection&&onHandleUnhandled(r),r.rejection=1),!0===u?e=i:(s&&s.enter(),e=u(i),s&&(s.exit(),o=!0)),e===t.promise?f(new W("Promise-chain cycle")):(n=isThenable(e))?p(n,e,c,f):c(e)):f(i)}catch(l){s&&!o&&s.exit(),f(l)}},notify=function(t,r){t.notified||(t.notified=!0,A(function(){for(var e,n=t.reactions;e=n.get();)callReaction(e,t);t.notified=!1,r&&!t.rejection&&onUnhandled(t)}))},dispatchEvent=function(t,r,e){var n,o;q?((n=V.createEvent("Event")).promise=r,n.reason=e,n.initEvent(t,!1,!0),l.dispatchEvent(n)):n={promise:r,reason:e},!N&&(o=l["on"+t])?o(n):t===J&&I("Unhandled promise rejection",e)},onUnhandled=function(t){p(E,l,function(){var r,e=t.facade,n=t.value;if(isUnhandled(t)&&(r=O(function(){s?H.emit("unhandledRejection",n,e):dispatchEvent(J,e,n)}),t.rejection=s||isUnhandled(t)?2:1,r.error))throw r.value})},isUnhandled=function(t){return 1!==t.rejection&&!t.parent},onHandleUnhandled=function(t){p(E,l,function(){var r=t.facade;s?H.emit("rejectionHandled",r):dispatchEvent("rejectionhandled",r,t.value)})},bind=function(t,r,e){return function(n){t(r,n,e)}},internalReject=function(t,r,e){t.done||(t.done=!0,e&&(t=e),t.value=r,t.state=2,notify(t,!0))},internalResolve=function(t,r,e){if(!t.done){t.done=!0,e&&(t=e);try{if(t.facade===r)throw new W("Promise can't be resolved itself");var n=isThenable(r);n?A(function(){var e={done:!1};try{p(n,r,bind(internalResolve,e,t),bind(internalReject,e,t))}catch(o){internalReject(e,o,t)}}):(t.value=r,t.state=1,notify(t,!1))}catch(o){internalReject({done:!1},o,t)}}};if(C&&(B=function Promise(t){x(this,z),m(t),p(o,this);var r=U(this);try{t(bind(internalResolve,r),bind(internalReject,r))}catch(e){internalReject(r,e)}},(o=function Promise(t){_(this,{type:j,done:!1,notified:!1,parent:!1,reactions:new R,rejection:!1,state:0,value:null})}).prototype=g(z=B.prototype,"then",function then(r,e){var n=U(this),o=K(S(this,B));return n.parent=!0,o.ok=!b(r)||r,o.fail=b(e)&&e,o.domain=s?H.domain:t,0===n.state?n.reactions.add(o):A(function(){callReaction(o,n)}),o.promise}),i=function(){var t=new o,r=U(t);this.promise=t,this.resolve=bind(internalResolve,r),this.reject=bind(internalReject,r)},P.f=K=function(t){return t===B||t===a?new i(t):G(t)},!f&&b(T)&&L!==Object.prototype)){u=L.then,D||g(L,"then",function then(t,r){var e=this;return new B(function(t,r){p(u,e,t,r)}).then(t,r)},{unsafe:!0});try{delete L.constructor}catch($){}v&&v(L,z)}c({global:!0,constructor:!0,wrap:!0,forced:C},{Promise:B}),a=h.Promise,d(B,j,!1,!0),y(j)},function(r,e,n){var o=n(46),i=n(395),a=n(17),u=n(33)("species");r.exports=function(r,e){var n,c=o(r).constructor;return c===t||a(n=o(c)[u])?e:i(n)}},function(t,r,e){var n=e(89),o=e(31),i=TypeError;t.exports=function(t){if(n(t))return t;throw new i(o(t)+" is not a constructor")}},function(r,e,n){var o,i,a,u,c,f,s,l,h=n(4),p=n(117),g=n(84),v=n(21),d=n(38),y=n(7),m=n(74),b=n(76),w=n(42),x=n(397),S=n(398),E=n(189),A=h.setImmediate,I=h.clearImmediate,O=h.process,R=h.Dispatch,M=h.Function,T=h.MessageChannel,k=h.String,P=0,j={},C="onreadystatechange";y(function(){o=h.location}),c=function(t){if(d(j,t)){var r=j[t];delete j[t],r()}},f=function(t){return function(){c(t)}},s=function(t){c(t.data)},l=function(t){h.postMessage(k(t),o.protocol+"//"+o.host)},A&&I||(A=function setImmediate(r){var e,n;return x(arguments.length,1),e=v(r)?r:M(r),n=b(arguments,1),j[++P]=function(){p(e,t,n)},i(P),P},I=function clearImmediate(t){delete j[t]},E?i=function(t){O.nextTick(f(t))}:R&&R.now?i=function(t){R.now(f(t))}:T&&!S?(u=(a=new T).port2,a.port1.onmessage=s,i=g(u.postMessage,u)):h.addEventListener&&v(h.postMessage)&&!h.importScripts&&o&&"file:"!==o.protocol&&!y(l)?(i=l,h.addEventListener("message",s,!1)):i=C in w("script")?function(t){m.appendChild(w("script"))[C]=function(){m.removeChild(this),c(t)}}:function(t){setTimeout(f(t),0)}),r.exports={set:A,clear:I}},function(t,r,e){var n=TypeError;t.exports=function(t,r){if(t<r)throw new n("Not enough arguments");return t}},function(t,r,e){var n=e(28);t.exports=/ipad|iphone|ipod/i.test(n)&&/applewebkit/i.test(n)},function(r,e,n){var o,i,a,u,c,f,s,l=n(4),h=n(400),p=n(84),g=n(396).set,v=n(401),d=n(398),y=n(402),m=n(403),b=n(189),w=l.MutationObserver||l.WebKitMutationObserver,x=l.document,S=l.process,E=l.Promise,A=h("queueMicrotask");A||(f=new v,s=function(){var t,r;for(b&&(t=S.domain)&&t.exit();r=f.get();)try{r()}catch(e){throw f.head&&o(),e}t&&t.enter()},d||b||m||!w||!x?!y&&E&&E.resolve?((u=E.resolve(t)).constructor=E,c=p(u.then,u),o=function(){c(s)}):b?o=function(){S.nextTick(s)}:(g=p(g,l),o=function(){g(s)}):(i=!0,a=x.createTextNode(""),new w(s).observe(a,{characterData:!0}),o=function(){a.data=i=!i}),A=function(t){f.head||o(),f.add(t)}),r.exports=A},function(t,r,e){var n=e(4),o=e(6),i=Object.getOwnPropertyDescriptor;t.exports=function(t){if(!o)return n[t];var r=i(n,t);return r&&r.value}},function(t,r,e){var Queue=function(){this.head=null,this.tail=null};Queue.prototype={add:function(t){var r={item:t,next:null},e=this.tail;e?e.next=r:this.head=r,this.tail=r},get:function(){var t=this.head;if(t)return null===(this.head=t.next)&&(this.tail=null),t.item}},t.exports=Queue},function(t,r,e){var n=e(28);t.exports=/ipad|iphone|ipod/i.test(n)&&"undefined"!=typeof Pebble},function(t,r,e){var n=e(28);t.exports=/web0s(?!.*chrome)/i.test(n)},function(t,r,e){t.exports=function(t,r){try{1===arguments.length?console.error(t):console.error(t,r)}catch(e){}}},function(t,r,e){t.exports=function(t){try{return{error:!1,value:t()}}catch(r){return{error:!0,value:r}}}},function(t,r,e){var n=e(4);t.exports=n.Promise},function(t,r,e){var n=e(4),o=e(406),i=e(21),a=e(67),u=e(50),c=e(33),f=e(190),s=e(36),l=e(27),h=o&&o.prototype,p=c("species"),g=!1,v=i(n.PromiseRejectionEvent),d=a("Promise",function(){var t,r,e=u(o),n=e!==String(o);return!n&&66===l||!(!s||h["catch"]&&h["finally"])||!(l&&!(l<51)&&/native code/.test(e)||(r=function(t){t(function(){},function(){})},((t=new o(function(t){t(1)})).constructor={})[p]=r,g=t.then(function(){})instanceof r))||!(n||"BROWSER"!==f&&"DENO"!==f||v)});t.exports={CONSTRUCTOR:d,REJECTION_EVENT:v,SUBCLASSING:g}},function(r,e,n){var o=n(30),i=TypeError,PromiseCapability=function(r){var e,n;this.promise=new r(function(r,o){if(e!==t||n!==t)throw new i("Bad Promise constructor");e=r,n=o}),this.resolve=o(e),this.reject=o(n)};r.exports.f=function(t){return new PromiseCapability(t)}},function(t,r,e){var n=e(3),o=e(8),i=e(30),a=e(408),u=e(405),c=e(137);n({target:"Promise",stat:!0,forced:e(410)},{all:function all(t){var r=this,e=a.f(r),n=e.resolve,f=e.reject,s=u(function(){var e=i(r.resolve),a=[],u=0,s=1;c(t,function(t){var i=u++,c=!1;s++,o(e,r,t).then(function(t){c||(c=!0,a[i]=t,--s||n(a))},f)}),--s||n(a)});return s.error&&f(s.value),e.promise}})},function(r,e,n){var o=n(406),i=n(172),a=n(407).CONSTRUCTOR;r.exports=a||!i(function(r){o.all(r).then(t,function(){})})},function(r,e,n){var o,i=n(3),a=n(36),u=n(407).CONSTRUCTOR,c=n(406),f=n(23),s=n(21),l=n(47),h=c&&c.prototype;i({target:"Promise",proto:!0,forced:u,real:!0},{"catch":function(r){return this.then(t,r)}}),!a&&s(c)&&(o=f("Promise").prototype["catch"],h["catch"]!==o&&l(h,"catch",o,{unsafe:!0}))},function(t,r,e){var n=e(3),o=e(8),i=e(30),a=e(408),u=e(405),c=e(137);n({target:"Promise",stat:!0,forced:e(410)},{race:function race(t){var r=this,e=a.f(r),n=e.reject,f=u(function(){var a=i(r.resolve);c(t,function(t){o(a,r,t).then(e.resolve,n)})});return f.error&&n(f.value),e.promise}})},function(t,r,e){var n=e(3),o=e(408);n({target:"Promise",stat:!0,forced:e(407).CONSTRUCTOR},{reject:function reject(t){var r=o.f(this);return(0,r.reject)(t),r.promise}})},function(t,r,e){var n=e(3),o=e(23),i=e(36),a=e(406),u=e(407).CONSTRUCTOR,c=e(415),f=o("Promise"),s=i&&!u;n({target:"Promise",stat:!0,forced:i||u},{resolve:function resolve(t){return c(s&&this===f?a:this,t)}})},function(t,r,e){var n=e(46),o=e(20),i=e(408);t.exports=function(t,r){var e;return n(t),o(r)&&r.constructor===t?r:((0,(e=i.f(t)).resolve)(r),e.promise)}},function(t,r,e){var n=e(3),o=e(8),i=e(30),a=e(408),u=e(405),c=e(137);n({target:"Promise",stat:!0,forced:e(410)},{allSettled:function allSettled(t){var r=this,e=a.f(r),n=e.resolve,f=e.reject,s=u(function(){var e=i(r.resolve),a=[],u=0,f=1;c(t,function(t){var i=u++,c=!1;f++,o(e,r,t).then(function(t){c||(c=!0,a[i]={status:"fulfilled",value:t},--f||n(a))},function(t){c||(c=!0,a[i]={status:"rejected",reason:t},--f||n(a))})}),--f||n(a)});return s.error&&f(s.value),e.promise}})},function(t,r,e){var n=e(3),o=e(8),i=e(30),a=e(23),u=e(408),c=e(405),f=e(137),s=e(410),l="No one promise resolved";n({target:"Promise",stat:!0,forced:s},{any:function any(t){var r=this,e=a("AggregateError"),n=u.f(r),s=n.resolve,h=n.reject,p=c(function(){var n=i(r.resolve),a=[],u=0,c=1,p=!1;f(t,function(t){var i=u++,f=!1;c++,o(n,r,t).then(function(t){f||p||(p=!0,s(t))},function(t){f||p||(f=!0,a[i]=t,--c||h(new e(a,l)))})}),--c||h(new e(a,l))});return p.error&&h(p.value),n.promise}})},function(t,r,e){var n,o=e(3),i=e(36),a=e(406),u=e(7),c=e(23),f=e(21),s=e(394),l=e(415),h=e(47),p=a&&a.prototype;o({target:"Promise",proto:!0,real:!0,forced:!!a&&u(function(){p["finally"].call({then:function(){}},function(){})})},{"finally":function(t){var r=s(this,c("Promise")),e=f(t);return this.then(e?function(e){return l(r,t()).then(function(){return e})}:t,e?function(e){return l(r,t()).then(function(){throw e})}:t)}}),!i&&f(a)&&(n=c("Promise").prototype["finally"],p["finally"]!==n&&h(p,"finally",n,{unsafe:!0}))},function(r,e,n){var o=n(3),i=n(4),a=n(117),u=n(76),c=n(415),f=n(408),s=n(30),l=n(405),h=n(7),p=i.Promise,g=!1;o({target:"Promise",stat:!0,forced:!p||!p["try"]||h(function(){var t=p.resolve();return p["try"](function(r){return g=8===r,t},8)!==t})||!g},{"try":function(r){var e,n=arguments.length>1?u(arguments,1):[],o=l(function(){return a(s(r),t,n)});return o.error?((0,(e=f.f(this)).reject)(o.value),e.promise):c(this,o.value)}})},function(t,r,e){var n=e(3),o=e(408);n({target:"Promise",stat:!0},{withResolvers:function withResolvers(){var t=o.f(this);return{promise:t.promise,resolve:t.resolve,reject:t.reject}}})},function(t,r,e){var n=e(3),o=e(422),i=e(7),a=Array.fromAsync;n({target:"Array",stat:!0,forced:!a||i(function(){var t=0;return a.call(function(){return t++,[]},{length:0}),1!==t})},{fromAsync:o})},function(r,e,n){
var o=n(84),i=n(14),a=n(89),u=n(423),c=n(140),f=n(267),s=n(141),l=n(29),h=n(23),p=n(206),g=n(33),v=n(424),d=n(426).toArray,y=g("asyncIterator"),m=i(p("Array","values")),b=i(m([]).next),safeArrayIterator=function(){return new SafeArrayIterator(this)},SafeArrayIterator=function(t){this.iterator=m(t)};SafeArrayIterator.prototype.next=function(){return b(this.iterator)},r.exports=function fromAsync(r){var e=this,n=arguments.length,i=n>1?arguments[1]:t,p=n>2?arguments[2]:t;return new(h("Promise"))(function(n){var h,g,m,b;i!==t&&(i=o(i,p)),g=(h=l(r,y))?t:s(r)||safeArrayIterator,m=a(e)?new e:[],b=h?u(r,h):new v(f(c(r,g))),n(d(b,i,m))})}},function(t,r,e){var n=e(8),o=e(424),i=e(46),a=e(140),u=e(267),c=e(29),f=e(33)("asyncIterator");t.exports=function(t,r){var e=arguments.length<2?c(t,f):r;return e?i(n(e,t)):new o(u(a(t)))}},function(r,e,n){var o=n(8),i=n(46),a=n(71),u=n(29),c=n(215),f=n(51),s=n(142),l=n(23),h=n(425),p=n(180),g=l("Promise"),v="AsyncFromSyncIterator",d=f.set,y=f.getterFor(v),asyncFromSyncIteratorContinuation=function(t,r,e,n,o){var i=t.done;g.resolve(t.value).then(function(t){r(p(t,i))},function(t){if(!i&&o)try{s(n,"throw",t)}catch(r){t=r}e(t)})},m=function AsyncIterator(t){t.type=v,d(this,t)};m.prototype=c(a(h),{next:function next(){var r=y(this),e=arguments.length>0,n=e?arguments[0]:t;return new g(function(t,a){var u=i(e?o(r.next,r.iterator,n):o(r.next,r.iterator));asyncFromSyncIteratorContinuation(u,t,a,r.iterator,!0)})},"return":function(){var r=y(this).iterator,e=arguments.length>0,n=e?arguments[0]:t;return new g(function(a,c){var f,s=u(r,"return");if(s===t)return a(p(n,!0));f=i(e?o(s,r,n):o(s,r)),asyncFromSyncIteratorContinuation(f,a,c,r)})},"throw":function(){var r=y(this).iterator,e=arguments.length>0,n=e?arguments[0]:t;return new g(function(a,c){var f,l=u(r,"throw");if(l===t){try{s(r,"normal")}catch(h){return c(h)}return c(new TypeError("The iterator does not provide a throw method"))}f=i(e?o(l,r,n):o(l,r)),asyncFromSyncIteratorContinuation(f,a,c,r,!0)})}}),r.exports=m},function(t,r,e){var n,o,i=e(4),a=e(35),u=e(21),c=e(71),f=e(135),s=e(47),l=e(33),h=e(36),p="USE_FUNCTION_CONSTRUCTOR",g=l("asyncIterator"),v=i.AsyncIterator,d=a.AsyncIteratorPrototype;if(d)n=d;else if(u(v))n=v.prototype;else if(a[p]||i[p])try{o=f(f(f(Function("return async function*(){}()")()))),f(o)===Object.prototype&&(n=o)}catch(y){}n?h&&(n=c(n)):n={},u(n[g])||s(n,g,function(){return this}),t.exports=n},function(r,e,n){var o=n(8),i=n(30),a=n(46),u=n(20),c=n(148),f=n(23),s=n(90),l=n(149),h=n(267),p=n(427),createMethod=function(r){var e=0===r,n=1===r,g=2===r,v=3===r;return function(r,d,y){var m,b,w,x,S,E;return a(r),!(m=d!==t)&&e||i(d),b=h(r),w=f("Promise"),x=b.iterator,S=b.next,E=0,new w(function(r,i){var ifAbruptCloseAsyncIterator=function(t){p(x,i,t,i)},loop=function(){try{try{c(E)}catch(f){return ifAbruptCloseAsyncIterator(f)}w.resolve(a(o(S,x))).then(function(o){var c,f,h,b;try{if(a(o).done)e?(l(y,E),r(y)):r(!v&&(g||t));else{c=o.value;try{m?(f=E++,h=d(c,f),b=function(t){if(n)loop();else if(g)t?loop():p(x,r,!1,i);else if(e)try{s(y,f,t),loop()}catch(o){ifAbruptCloseAsyncIterator(o)}else t?p(x,r,v||c,i):loop()},u(h)?w.resolve(h).then(b,ifAbruptCloseAsyncIterator):b(h)):(s(y,E++,c),loop())}catch(S){ifAbruptCloseAsyncIterator(S)}}}catch(A){i(A)}},i)}catch(h){i(h)}};loop()})}};r.exports={toArray:createMethod(0),forEach:createMethod(1),every:createMethod(2),some:createMethod(3),find:createMethod(4)}},function(t,r,e){var n=e(8),o=e(46),i=e(23),a=e(29);t.exports=function(t,r,e,u){try{var c=a(t,"return");if(c)return i("Promise").resolve(n(c,t)).then(function(t){try{r!==u&&o(t)}catch(n){return void u(n)}r(e)},function(t){r===u?r(e):u(t)})}catch(f){return u(r===u?e:f)}r(e)}},function(r,e,n){var o=n(3),i=n(6),a=n(23),u=n(30),c=n(216),f=n(47),s=n(215),l=n(77),h=n(33),p=n(51),g=n(255),v=n(27),d=a("Promise"),y=a("SuppressedError"),m=ReferenceError,b=h("asyncDispose"),w=h("toStringTag"),x="AsyncDisposableStack",S=p.set,E=p.getterFor(x),A="async-dispose",I="disposed",getPendingAsyncDisposableStackInternalState=function(t){var r=E(t);if(r.state===I)throw new m(x+" already disposed");return r},O=function AsyncDisposableStack(){S(c(this,R),{type:x,state:"pending",stack:[]}),i||(this.disposed=!1)},R=O.prototype;s(R,{disposeAsync:function disposeAsync(){var r=this;return new d(function(e,n){var o,a,u,c,f,s,l=E(r);if(l.state===I)return e(t);l.state=I,i||(r.disposed=!0),a=(o=l.stack).length,u=!1,f=function(t){u?c=new y(t,c):(u=!0,c=t),s()},(s=function(){if(a){var r=o[--a];o[a]=null;try{d.resolve(r()).then(s,f)}catch(i){f(i)}}else l.stack=null,u?n(c):e(t)})()})},use:function use(t){return g(getPendingAsyncDisposableStackInternalState(this),t,A),t},adopt:function adopt(r,e){var n=getPendingAsyncDisposableStackInternalState(this);return u(e),g(n,t,A,function(){return e(r)}),r},defer:function defer(r){var e=getPendingAsyncDisposableStackInternalState(this);u(r),g(e,t,A,r)},move:function move(){var t=getPendingAsyncDisposableStackInternalState(this),r=new O;return E(r).stack=t.stack,t.stack=[],t.state=I,i||(this.disposed=!0),r}}),i&&l(R,"disposed",{configurable:!0,get:function disposed(){return E(this).state===I}}),f(R,b,R.disposeAsync,{name:"disposeAsync"}),f(R,w,x,{nonWritable:!0}),o({global:!0,constructor:!0,forced:v&&v<136},{AsyncDisposableStack:O})},function(r,e,n){var o=n(8),i=n(47),a=n(23),u=n(29),c=n(38),f=n(33),s=n(425),l=f("asyncDispose"),h=a("Promise");c(s,l)||i(s,l,function(){var r=this;return new h(function(e,n){var i=u(r,"return");i?h.resolve(o(i,r)).then(function(){e(t)},n):e(t)})})},function(t,r,e){var n=e(3),o=e(117),i=e(30),a=e(46);n({target:"Reflect",stat:!0,forced:!e(7)(function(){Reflect.apply(function(){})})},{apply:function apply(t,r,e){return o(i(t),r,a(e))}})},function(t,r,e){var n=e(3),o=e(23),i=e(117),a=e(258),u=e(395),c=e(46),f=e(20),s=e(71),l=e(7),h=o("Reflect","construct"),p=Object.prototype,g=[].push,v=l(function(){function F(){}return!(h(function(){},[],F)instanceof F)}),d=!l(function(){h(function(){})}),y=v||d;n({target:"Reflect",stat:!0,forced:y,sham:y},{construct:function construct(t,r){var e,n,o,l,y;if(u(t),e=arguments.length<3?t:u(arguments[2]),c(r),d&&!v)return h(t,r,e);if(t===e){switch(r.length){case 0:return new t;case 1:return new t(r[0]);case 2:return new t(r[0],r[1]);case 3:return new t(r[0],r[1],r[2]);case 4:return new t(r[0],r[1],r[2],r[3])}return i(g,n=[null],r),new(i(a,t,n))}return l=s(f(o=e.prototype)?o:p),y=i(t,l,r),f(y)?y:l}})},function(r,e,n){var o=n(3),i=n(6),a=n(46),u=n(18),c=n(44),f=n(21),s=n(7),l=TypeError;o({target:"Reflect",stat:!0,forced:s(function(){Reflect.defineProperty(c.f({},1,{value:1}),1,{value:2})}),sham:!i},{defineProperty:function defineProperty(r,e,n){var o,i,s;if(a(r),o=u(e),a(n),("get"in n||"set"in n)&&("get"in n&&!f(i=n.get)&&i!==t||"set"in n&&!f(s=n.set)&&s!==t||"value"in n||"writable"in n))throw new l("Invalid property descriptor");try{return c.f(r,o,n),!0}catch(h){return!1}}})},function(t,r,e){var n=e(3),o=e(46),i=e(5).f,a=e(18);n({target:"Reflect",stat:!0},{deleteProperty:function deleteProperty(t,r){var e,n;return o(t),e=a(r),!((n=i(t,e))&&!n.configurable)&&delete t[e]}})},function(r,e,n){var o=n(3),i=n(8),a=n(20),u=n(46),c=n(435),f=n(5),s=n(135),l=n(18),$get=function(r,e,n){var o,l;return u(r)===n?r[e]:(o=f.f(r,e))?c(o)?o.value:o.get===t?t:i(o.get,n):(l=s(r),a(l)?$get(l,e,n):t)};o({target:"Reflect",stat:!0},{get:function get(t,r){return $get(u(t),l(r),arguments.length<3?t:arguments[2])}})},function(r,e,n){var o=n(38);r.exports=function(r){return r!==t&&(o(r,"value")||o(r,"writable"))}},function(t,r,e){var n=e(3),o=e(6),i=e(46),a=e(5);n({target:"Reflect",stat:!0,sham:!o},{getOwnPropertyDescriptor:function getOwnPropertyDescriptor(t,r){return a.f(i(t),r)}})},function(t,r,e){var n=e(3),o=e(46),i=e(135);n({target:"Reflect",stat:!0,sham:!e(136)},{getPrototypeOf:function getPrototypeOf(t){return i(o(t))}})},function(t,r,e){e(3)({target:"Reflect",stat:!0},{has:function has(t,r){return r in t}})},function(t,r,e){var n=e(3),o=e(46),i=e(309);n({target:"Reflect",stat:!0},{isExtensible:function isExtensible(t){return o(t),i(t)}})},function(t,r,e){e(3)({target:"Reflect",stat:!0},{ownKeys:e(56)})},function(t,r,e){var n=e(3),o=e(23),i=e(46);n({target:"Reflect",stat:!0,sham:!e(303)},{preventExtensions:function preventExtensions(t){i(t);try{var r=o("Object","preventExtensions");return r&&r(t),!0}catch(e){return!1}}})},function(r,e,n){var o=n(3),i=n(8),a=n(46),u=n(20),c=n(435),f=n(7),s=n(44),l=n(5),h=n(135),p=n(11),g=n(18),$set=function(r,e,n,o){var f,g,v,d=l.f(a(r),e);if(!d){if(u(g=h(r)))return $set(g,e,n,o);d=p(0)}if(c(d)){if(!1===d.writable||!u(o))return!1;if(f=l.f(o,e)){if(!c(f)||!1===f.writable)return!1;s.f(o,e,{value:n})}else try{s.f(o,e,p(0,n))}catch(y){return!1}}else{if((v=d.set)===t)return!1;i(v,o,n)}return!0};o({target:"Reflect",stat:!0,forced:f(function(){var Constructor=function(){},t=s.f(new Constructor,"a",{configurable:!0});return!1!==Reflect.set(Constructor.prototype,"a",1,t)})},{set:function set(t,r,e){return $set(a(t),g(r),e,arguments.length<4?t:arguments[3])}})},function(t,r,e){var n=e(3),o=e(46),i=e(121),a=e(119);a&&n({target:"Reflect",stat:!0},{setPrototypeOf:function setPrototypeOf(t,r){o(t),i(r);try{return a(t,r),!0}catch(e){return!1}}})},function(t,r,e){var n=e(3),o=e(4),i=e(82);n({global:!0},{Reflect:{}}),i(o.Reflect,"Reflect",!0)},function(r,e,n){var o,i,a,u=n(6),c=n(4),f=n(14),s=n(67),l=n(124),h=n(43),p=n(71),g=n(57).f,v=n(24),d=n(446),y=n(68),m=n(447),b=n(450),w=n(123),x=n(47),S=n(7),E=n(38),A=n(51).enforce,I=n(201),O=n(33),R=n(451),M=n(452),T=O("match"),k=c.RegExp,P=k.prototype,j=c.SyntaxError,C=f(P.exec),N=f("".charAt),D=f("".replace),U=f("".indexOf),_=f("".slice),L=/^\?<[^\s\d!#%&*+<=>@^][^\s!#%&*+<=>@^]*>/,B=/a/g,z=/a/g,W=new k(B)!==B,V=b.MISSED_STICKY,H=b.UNSUPPORTED_Y,K=u&&(!W||V||R||M||S(function(){return z[T]=!1,k(B)!==B||k(z)===z||"/a/i"!==String(k(B,"i"))}));if(s("RegExp",K)){for(o=function RegExp(r,e){var n,i,a,u,c,f,s=v(P,this),g=d(r),b=e===t,w=[],x=r;if(!s&&g&&b&&r.constructor===o)return r;if((g||v(P,r))&&(r=r.source,b&&(e=m(x))),r=r===t?"":y(r),e=e===t?"":y(e),x=r,R&&"dotAll"in B&&(i=!!e&&U(e,"s")>-1)&&(e=D(e,/s/g,"")),n=e,V&&"sticky"in B&&(a=!!e&&U(e,"y")>-1)&&H&&(e=D(e,/y/g,"")),M&&(r=(u=function(t){for(var r,e,n,o,i=t.length,a=0,u="",c=[],f=p(null),s=!1,l=!1,h=0,g="";a<i;a++){if("\\"===(r=N(t,a))){if(r+=N(t,++a),!l&&"\\"===N(r,1)){u+="\\x5c";continue}}else if("]"===r)s=!1;else if(!s)switch(!0){case"["===r:s=!0;break;case"("===r:u+=r,C(L,_(t,a+1))?(a+=2,l=!0,h++):"?"!==N(t,a+1)&&h++;continue;case">"===r&&l:if(""===g||E(f,g))throw new j("Invalid capture group name");f[g]=!0,c[c.length]=[g,h],l=!1,g="";continue}l?g+=r:u+=r}for(e=0;e<c.length;e++)for(n="\\k<"+c[e][0]+">",o="\\"+c[e][1];U(u,n)>-1;)u=D(u,n,o);return[u,c]}(r))[0],w=u[1]),c=l(k(r,e),s?this:P,o),(i||a||w.length)&&(f=A(c),i&&(f.dotAll=!0,f.raw=o(function(t){for(var r,e=t.length,n=0,o="",i=!1;n<e;n++)"\\"!==(r=N(t,n))?i||"."!==r?("["===r?i=!0:"]"===r&&(i=!1),o+=r):o+="[\\s\\S]":o+=r+N(t,++n);return o}(r),n)),a&&(f.sticky=!0),w.length&&(f.groups=w)),r!==x)try{h(c,"source",""===x?"(?:)":x)}catch(S){}return c},i=g(k),a=0;i.length>a;)w(o,k,i[a++]);P.constructor=o,o.prototype=P,x(c,"RegExp",o,{constructor:!0})}I("RegExp")},function(r,e,n){var o=n(20),i=n(15),a=n(33)("match");r.exports=function(r){var e;return o(r)&&((e=r[a])!==t?!!e:"RegExp"===i(r))}},function(t,r,e){var n=e(8),o=e(38),i=e(24),a=e(448),u=e(449),c=RegExp.prototype;t.exports=a.correct?function(t){return t.flags}:function(t){return a.correct||!i(c,t)||o(t,"flags")?t.flags:n(u,t)}},function(t,r,e){var n=e(4),o=e(7),i=n.RegExp,a=!o(function(){var t,r,e,n,o,a,u=!0;try{i(".","d")}catch(c){u=!1}for(a in t={},r="",e=u?"dgimsy":"gimsy",n=function(e,n){Object.defineProperty(t,e,{get:function(){return r+=n,!0}})},o={dotAll:"s",global:"g",ignoreCase:"i",multiline:"m",sticky:"y"},u&&(o.hasIndices="d"),o)n(a,o[a]);return Object.getOwnPropertyDescriptor(i.prototype,"flags").get.call(t)!==e||r!==e});t.exports={correct:a}},function(t,r,e){var n=e(46);t.exports=function(){var t=n(this),r="";return t.hasIndices&&(r+="d"),t.global&&(r+="g"),t.ignoreCase&&(r+="i"),t.multiline&&(r+="m"),t.dotAll&&(r+="s"),t.unicode&&(r+="u"),t.unicodeSets&&(r+="v"),t.sticky&&(r+="y"),r}},function(t,r,e){var n=e(7),o=e(4).RegExp,i=n(function(){var t=o("a","y");return t.lastIndex=2,null!==t.exec("abcd")}),a=i||n(function(){return!o("a","y").sticky}),u=i||n(function(){var t=o("^r","gy");return t.lastIndex=2,null!==t.exec("str")});t.exports={BROKEN_CARET:u,MISSED_STICKY:a,UNSUPPORTED_Y:i}},function(t,r,e){var n=e(7),o=e(4).RegExp;t.exports=n(function(){var t=o(".","s");return!(t.dotAll&&t.test("\n")&&"s"===t.flags)})},function(t,r,e){var n=e(7),o=e(4).RegExp;t.exports=n(function(){var t=o("(?<a>b)","g");return"b"!==t.exec("b").groups.a||"bc"!=="b".replace(t,"$<a>c")})},function(t,r,e){var n=e(3),o=e(14),i=e(454),a=e(38),u=e(248).start,c=e(341),f=Array,s=RegExp.escape,l=o("".charAt),h=o("".charCodeAt),p=o(1.1.toString),g=o([].join),v=/^[0-9a-z]/i,d=/^[$()*+./?[\\\]^{|}]/,y=RegExp("^[!\"#%&',\\-:;<=>@`~"+c+"]"),m=o(v.exec),b={"\t":"t","\n":"n","\x0B":"v","\f":"f","\r":"r"},escapeChar=function(t){var r=p(h(t,0),16);return r.length<3?"\\x"+u(r,2,"0"):"\\u"+u(r,4,"0")};n({target:"RegExp",stat:!0,forced:!s||"\\x61bð €ª"!==s("abð €ª")},{escape:function escape(t){var r,e,n,o,u;for(i(t),e=f(r=t.length),n=0;n<r;n++)o=l(t,n),0===n&&m(v,o)?e[n]=escapeChar(o):a(b,o)?e[n]="\\"+b[o]:m(d,o)?e[n]="\\"+o:m(y,o)?e[n]=escapeChar(o):55296!=(63488&(u=h(o,0)))?e[n]=o:u>=56320||n+1>=r||56320!=(64512&h(t,n+1))?e[n]=escapeChar(o):(e[n]=o,e[++n]=l(t,n));return g(e,"")}})},function(t,r,e){var n=TypeError;t.exports=function(t){if("string"==typeof t)return t;throw new n("Argument is not a string")}},function(t,r,e){var n=e(6),o=e(451),i=e(15),a=e(77),u=e(51).get,c=RegExp.prototype,f=TypeError;n&&o&&a(c,"dotAll",{configurable:!0,get:function dotAll(){if(this!==c){if("RegExp"===i(this))return!!u(this).dotAll;throw new f("Incompatible receiver, RegExp required")}}})},function(t,r,e){var n=e(3),o=e(457);n({target:"RegExp",proto:!0,forced:/./.exec!==o},{exec:o})},function(r,e,n){var o,i,a=n(8),u=n(14),c=n(68),f=n(449),s=n(450),l=n(34),h=n(71),p=n(51).get,g=n(451),v=n(452),d=l("native-string-replace","".replace),y=/t/.exec,m=y,b=u("".charAt),w=u("".indexOf),x=u("".replace),S=u("".slice),E=(i=/b*/g,a(y,o=/a/,"a"),a(y,i,"a"),0!==o.lastIndex||0!==i.lastIndex),A=s.BROKEN_CARET,I=/()??/.exec("")[1]!==t,setGroups=function(t,r){var e,n,o=t.groups=h(null);for(e=0;e<r.length;e++)o[(n=r[e])[0]]=t[n[1]]};(E||I||A||g||v)&&(m=function exec(r){var e,n,o,i,u,s,l,h,g,v,O,R=this,M=p(R),T=c(r),k=M.raw;return k?(k.lastIndex=R.lastIndex,e=a(m,k,T),R.lastIndex=k.lastIndex,e&&M.groups&&setGroups(e,M.groups),e):(i=M.groups,u=A&&R.sticky,s=a(f,R),l=R.source,h=0,g=T,u&&(s=x(s,"y",""),-1===w(s,"g")&&(s+="g"),g=S(T,R.lastIndex),v=R.lastIndex>0&&b(T,R.lastIndex-1),R.lastIndex>0&&(!R.multiline||R.multiline&&"\n"!==v&&"\r"!==v&&"\u2028"!==v&&"\u2029"!==v)&&(l="(?: (?:"+l+"))",g=" "+g,h++),n=new RegExp("^(?:"+l+")",s)),I&&(n=new RegExp("^"+l+"$(?!\\s)",s)),E&&(o=R.lastIndex),O=a(y,u?n:R,g),u?O?(O.input=T,O[0]=S(O[0],h),O.index=R.lastIndex,R.lastIndex+=O[0].length):R.lastIndex=0:E&&O&&(R.lastIndex=R.global?O.index+O[0].length:o),I&&O&&O.length>1&&a(d,O[0],n,function(){for(var r=1;r<arguments.length-2;r++)arguments[r]===t&&(O[r]=t)}),O&&i&&setGroups(O,i),O)}),r.exports=m},function(t,r,e){var n=e(6),o=e(77),i=e(448),a=e(449);n&&!i.correct&&(o(RegExp.prototype,"flags",{configurable:!0,get:a}),i.correct=!0)},function(t,r,e){var n=e(6),o=e(450).MISSED_STICKY,i=e(15),a=e(77),u=e(51).get,c=RegExp.prototype,f=TypeError;n&&o&&a(c,"sticky",{configurable:!0,get:function sticky(){if(this!==c){if("RegExp"===i(this))return!!u(this).sticky;throw new f("Incompatible receiver, RegExp required")}}})},function(t,r,e){var n,o,i,a,u,c,f,s,l;e(456),n=e(3),o=e(8),i=e(21),a=e(46),u=e(68),s=!1,(l=/[ac]/).exec=function(){return s=!0,/./.exec.apply(this,arguments)},c=!0===l.test("abc")&&s,f=/./.test,n({target:"RegExp",proto:!0,forced:!c},{test:function(t){var r,e=a(this),n=u(t),c=e.exec;return i(c)?null!==(r=o(c,e,n))&&(a(r),!0):o(f,e,n)}})},function(t,r,e){var n=e(49).PROPER,o=e(47),i=e(46),a=e(68),u=e(7),c=e(447),f="toString",s=RegExp.prototype,l=s[f];(u(function(){return"/a/b"!==l.call({source:"a",flags:"b"})})||n&&l.name!==f)&&o(s,f,function toString(){var t=i(this);return"/"+a(t.source)+"/"+a(c(t))},{unsafe:!0})},function(t,r,e){e(463)},function(r,e,n){n(307)("Set",function(r){return function Set(){return r(this,arguments.length?arguments[0]:t)}},n(311))},function(t,r,e){var n=e(3),o=e(465),i=e(7);n({target:"Set",proto:!0,real:!0,forced:!e(473)("difference",function(t){return 0===t.size})||i(function(){var t={size:1,has:function(){return!0},keys:function(){var t=0;return{next:function(){var e=t++>1;return r.has(1)&&r.clear(),{done:e,value:2}}}}},r=new Set([1,2,3,4]);return 3!==r.difference(t).size})},{difference:o})},function(t,r,e){var n=e(466),o=e(467),i=e(468),a=e(471),u=e(472),c=e(469),f=e(470),s=o.has,l=o.remove;t.exports=function difference(t){var r=n(this),e=u(t),o=i(r);return a(o)<=e.size?c(o,function(t){e.includes(t)&&l(o,t)}):f(e.getIterator(),function(t){s(o,t)&&l(o,t)}),o}},function(t,r,e){var n=e(467).has;t.exports=function(t){return n(t),t}},function(t,r,e){var n=e(14),o=Set.prototype;t.exports={Set:Set,add:n(o.add),has:n(o.has),remove:n(o["delete"]),proto:o}},function(t,r,e){var n=e(467),o=e(469),i=n.Set,a=n.add;t.exports=function(t){var r=new i;return o(t,function(t){a(r,t)}),r}},function(t,r,e){var n=e(14),o=e(470),i=e(467),a=i.Set,u=i.proto,c=n(u.forEach),f=n(u.keys),s=f(new a).next;t.exports=function(t,r,e){return e?o({iterator:f(t),next:s},r):c(t,r)}},function(r,e,n){var o=n(8);r.exports=function(r,e,n){for(var i,a,u=n?r:r.iterator,c=r.next;!(i=o(c,u)).done;)if((a=e(i.value))!==t)return a}},function(t,r,e){var n=e(120),o=e(467);t.exports=n(o.proto,"size","get")||function(t){return t.size}},function(t,r,e){var n=e(30),o=e(46),i=e(8),a=e(61),u=e(267),c="Invalid size",f=RangeError,s=TypeError,l=Math.max,SetRecord=function(t,r){this.set=t,this.size=l(r,0),this.has=n(t.has),this.keys=n(t.keys)};SetRecord.prototype={getIterator:function(){return u(o(i(this.keys,this.set)))},includes:function(t){return i(this.has,this.set,t)}},t.exports=function(t){var r,e;if(o(t),(r=+t.size)!=r)throw new s(c);if((e=a(r))<0)throw new f(c);return new SetRecord(t,e)}},function(t,r,e){var n=e(23),createSetLike=function(t){return{size:t,has:function(){return!1},keys:function(){return{next:function(){return{done:!0}}}}}},createSetLikeWithInfinitySize=function(t){return{size:t,has:function(){return!0},keys:function(){throw new Error("e")}}};t.exports=function(t,r){var e=n("Set");try{(new e)[t](createSetLike(0));try{return(new e)[t](createSetLike(-1)),!1}catch(o){if(!r)return!0;try{return(new e)[t](createSetLikeWithInfinitySize(-Infinity)),!1}catch(i){return r(new e([1,2])[t](createSetLikeWithInfinitySize(Infinity)))}}}catch(i){return!1}}},function(t,r,e){var n=e(3),o=e(7),i=e(475);n({target:"Set",proto:!0,real:!0,forced:!e(473)("intersection",function(t){return 2===t.size&&t.has(1)&&t.has(2)})||o(function(){return"3,2"!==String(Array.from(new Set([1,2,3]).intersection(new Set([3,2]))))})},{intersection:i})},function(t,r,e){var n=e(466),o=e(467),i=e(471),a=e(472),u=e(469),c=e(470),f=o.Set,s=o.add,l=o.has;t.exports=function intersection(t){var r=n(this),e=a(t),o=new f;return i(r)>e.size?c(e.getIterator(),function(t){l(r,t)&&s(o,t)}):u(r,function(t){e.includes(t)&&s(o,t)}),o}},function(t,r,e){var n=e(3),o=e(477);n({target:"Set",proto:!0,real:!0,forced:!e(473)("isDisjointFrom",function(t){return!t})},{isDisjointFrom:o})},function(t,r,e){var n=e(466),o=e(467).has,i=e(471),a=e(472),u=e(469),c=e(470),f=e(142);t.exports=function isDisjointFrom(t){var r,e=n(this),s=a(t);return i(e)<=s.size?!1!==u(e,function(t){if(s.includes(t))return!1},!0):(r=s.getIterator(),!1!==c(r,function(t){if(o(e,t))return f(r.iterator,"normal",!1)}))}},function(t,r,e){var n=e(3),o=e(479);n({target:"Set",proto:!0,real:!0,forced:!e(473)("isSubsetOf",function(t){return t})},{isSubsetOf:o})},function(t,r,e){var n=e(466),o=e(471),i=e(469),a=e(472);t.exports=function isSubsetOf(t){var r=n(this),e=a(t);return!(o(r)>e.size)&&!1!==i(r,function(t){if(!e.includes(t))return!1},!0)}},function(t,r,e){var n=e(3),o=e(481);n({target:"Set",proto:!0,real:!0,forced:!e(473)("isSupersetOf",function(t){return!t})},{isSupersetOf:o})},function(t,r,e){var n=e(466),o=e(467).has,i=e(471),a=e(472),u=e(470),c=e(142);t.exports=function isSupersetOf(t){var r,e=n(this),f=a(t);return!(i(e)<f.size)&&(r=f.getIterator(),!1!==u(r,function(t){if(!o(e,t))return c(r.iterator,"normal",!1)}))}},function(t,r,e){var n=e(3),o=e(483),i=e(484);n({target:"Set",proto:!0,real:!0,forced:!e(473)("symmetricDifference")||!i("symmetricDifference")},{symmetricDifference:o})},function(t,r,e){var n=e(466),o=e(467),i=e(468),a=e(472),u=e(470),c=o.add,f=o.has,s=o.remove;t.exports=function symmetricDifference(t){var r=n(this),e=a(t).getIterator(),o=i(r);return u(e,function(t){f(r,t)?s(o,t):c(o,t)}),o}},function(t,r,e){t.exports=function(t){var r,e,n;try{return r=new Set,e={size:0,has:function(){return!0},keys:function(){return Object.defineProperty({},"next",{get:function(){return r.clear(),r.add(4),function(){return{done:!0}}}})}},1===(n=r[t](e)).size&&4===n.values().next().value}catch(o){return!1}}},function(t,r,e){var n=e(3),o=e(486),i=e(484);n({target:"Set",proto:!0,real:!0,forced:!e(473)("union")||!i("union")},{union:o})},function(t,r,e){var n=e(466),o=e(467).add,i=e(468),a=e(472),u=e(470);t.exports=function union(t){var r=n(this),e=a(t).getIterator(),c=i(r);return u(e,function(t){o(c,t)}),c}},function(r,e,n){var o=n(3),i=n(14),a=n(16),u=n(61),c=n(68),f=n(7),s=i("".charAt);o({target:"String",proto:!0,forced:f(function(){return"\ud842"!=="ð ®·".at(-2)})},{at:function at(r){var e=c(a(this)),n=e.length,o=u(r),i=o>=0?o:n+o;return i<0||i>=n?t:s(e,i)}})},function(t,r,e){var n=e(3),o=e(489).codeAt;n({target:"String",proto:!0},{codePointAt:function codePointAt(t){return o(this,t)}})},function(r,e,n){var o=n(14),i=n(61),a=n(68),u=n(16),c=o("".charAt),f=o("".charCodeAt),s=o("".slice),createMethod=function(r){return function(e,n){var o,l,h=a(u(e)),p=i(n),g=h.length;return p<0||p>=g?r?"":t:(o=f(h,p))<55296||o>56319||p+1===g||(l=f(h,p+1))<56320||l>57343?r?c(h,p):o:r?s(h,p,p+2):l-56320+(o-55296<<10)+65536}};r.exports={codeAt:createMethod(!1),charAt:createMethod(!0)}},function(r,e,n){var o,i=n(3),a=n(85),u=n(5).f,c=n(64),f=n(68),s=n(491),l=n(16),h=n(492),p=n(36),g=a("".slice),v=Math.min,d=h("endsWith");i({target:"String",proto:!0,forced:!!(p||d||(o=u(String.prototype,"endsWith"),!o||o.writable))&&!d},{endsWith:function endsWith(r){var e,n,o,i,a=f(l(this));return s(r),e=f(r),o=a.length,i=(n=arguments.length>1?arguments[1]:t)===t?o:v(c(n),o),g(a,i-e.length,i)===e}})},function(t,r,e){var n=e(446),o=TypeError;t.exports=function(t){if(n(t))throw new o("The method doesn't accept regular expressions");return t}},function(t,r,e){var n=e(33)("match");t.exports=function(t){var r=/./;try{"/./"[t](r)}catch(e){try{return r[n]=!1,"/./"[t](r)}catch(o){}}return!1}},function(t,r,e){var n=e(3),o=e(14),i=e(60),a=RangeError,u=String.fromCharCode,c=String.fromCodePoint,f=o([].join);n({target:"String",stat:!0,arity:1,forced:!!c&&1!==c.length},{fromCodePoint:function fromCodePoint(t){for(var r,e=[],n=arguments.length,o=0;n>o;){if(i(r=+arguments[o],1114111)!==r)throw new a(r+" is not a valid code point");e[o++]=r<65536?u(r):u(55296+((r-=65536)>>10),r%1024+56320)}return f(e,"")}})},function(r,e,n){var o=n(3),i=n(14),a=n(491),u=n(16),c=n(68),f=n(492),s=i("".indexOf);o({target:"String",proto:!0,forced:!f("includes")},{includes:function includes(r){return!!~s(c(u(this)),c(a(r)),arguments.length>1?arguments[1]:t)}})},function(t,r,e){var n=e(3),o=e(14),i=e(16),a=e(68),u=o("".charCodeAt);n({target:"String",proto:!0},{isWellFormed:function isWellFormed(){var t,r,e=a(i(this)),n=e.length;for(t=0;t<n;t++)if(55296==(63488&(r=u(e,t)))&&(r>=56320||++t>=n||56320!=(64512&u(e,t))))return!1;return!0}})},function(r,e,n){var o=n(489).charAt,i=n(68),a=n(51),u=n(177),c=n(180),f="String Iterator",s=a.set,l=a.getterFor(f);u(String,"String",function(t){s(this,{type:f,string:i(t),index:0})},function next(){var r,e=l(this),n=e.string,i=e.index;return i>=n.length?c(t,!0):(r=o(n,i),e.index+=r.length,c(r,!1))})},function(r,e,n){var o=n(8),i=n(14),a=n(498),u=n(46),c=n(20),f=n(64),s=n(68),l=n(16),h=n(29),p=n(499),g=n(447),v=n(500),d=i("".indexOf);a("match",function(r,e,n){return[function match(e){var n,i=l(this),a=c(e)?h(e,r):t;return a?o(a,e,i):(n=s(i),new RegExp(e)[r](n))},function(t){var r,o,i,a,c,l,h=u(this),y=s(t),m=n(e,h,y);if(m.done)return m.value;if(r=s(g(h)),!~d(r,"g"))return v(h,y);for(o=!!~d(r,"u")||!!~d(r,"v"),h.lastIndex=0,i=[],a=0;null!==(c=v(h,y));)l=s(c[0]),i[a]=l,""===l&&(h.lastIndex=p(y,f(h.lastIndex),o)),a++;return 0===a?null:i}]})},function(t,r,e){var n,o,i,a,u,c,f,s;e(456),n=e(8),o=e(47),i=e(457),a=e(7),u=e(33),c=e(43),f=u("species"),s=RegExp.prototype,t.exports=function(t,r,e,l){var h,p,g=u(t),v=!a(function(){var r={};return r[g]=function(){return 7},7!==""[t](r)}),d=v&&!a(function(){var r,e=!1,n=/a/;return"split"===t&&((r={})[f]=function(){return n},(n={constructor:r,flags:""})[g]=/./[g]),n.exec=function(){return e=!0,null},n[g](""),!e});v&&d&&!e||(h=/./[g],p=r(g,""[t],function(t,r,e,o,a){var u=r.exec;return u===i||u===s.exec?v&&!a?{done:!0,value:n(h,r,e,o)}:{done:!0,value:n(t,e,r,o)}:{done:!1}}),o(String.prototype,t,p[0]),o(s,g,p[1])),l&&c(s[g],"sham",!0)}},function(t,r,e){var n=e(489).charAt;t.exports=function(t,r,e){return r+(e&&n(t,r).length||1)}},function(t,r,e){var n=e(8),o=e(46),i=e(21),a=e(15),u=e(457),c=TypeError;t.exports=function(t,r){var e,f=t.exec;if(i(f))return null!==(e=n(f,t,r))&&o(e),e;if("RegExp"===a(t))return n(u,t,r);throw new c("RegExp#exec called on incompatible receiver")}},function(r,e,n){var o=n(3),i=n(8),a=n(85),u=n(178),c=n(180),f=n(16),s=n(64),l=n(68),h=n(46),p=n(20),g=n(15),v=n(446),d=n(447),y=n(29),m=n(47),b=n(7),w=n(33),x=n(394),S=n(499),E=n(500),A=n(51),I=n(36),O=w("matchAll"),R="RegExp String",M=R+" Iterator",T=A.set,k=A.getterFor(M),P=RegExp.prototype,j=TypeError,C=a("".indexOf),N=a("".matchAll),D=!!N&&!b(function(){N("a",/./)}),U=u(function RegExpStringIterator(t,r,e,n){T(this,{type:M,regexp:t,string:r,global:e,unicode:n,done:!1})},R,function next(){var r,e,n,o=k(this);return o.done?c(t,!0):null===(n=E(r=o.regexp,e=o.string))?(o.done=!0,c(t,!0)):o.global?(""===l(n[0])&&(r.lastIndex=S(e,s(r.lastIndex),o.unicode)),c(n,!1)):(o.done=!0,c(n,!1))}),$matchAll=function(t){var r=h(this),e=l(t),n=x(r,RegExp),o=l(d(r)),i=new n(n===RegExp?r.source:r,o),a=!!~C(o,"g"),u=!!~C(o,"u")||!!~C(o,"v");return i.lastIndex=s(r.lastIndex),new U(i,e,a,u)};o({target:"String",proto:!0,forced:D},{matchAll:function matchAll(r){var e,n,o,a,u=f(this);if(p(r)){if(v(r)&&(e=l(f(d(r))),!~C(e,"g")))throw new j("`.matchAll` does not allow non-global regexes");if(D)return N(u,r);if((o=y(r,O))===t&&I&&"RegExp"===g(r)&&(o=$matchAll),o)return i(o,r,u)}else if(D)return N(u,r);return n=l(u),a=new RegExp(r,"g"),I?i($matchAll,a,n):a[O](n)}}),I||O in P||m(P,O,$matchAll)},function(r,e,n){var o=n(3),i=n(248).end;o({target:"String",proto:!0,forced:n(503)},{padEnd:function padEnd(r){return i(this,r,arguments.length>1?arguments[1]:t)}})},function(t,r,e){var n=e(28);t.exports=/Version\/10(?:\.\d+){1,2}(?: [\w./]+)?(?: Mobile\/\w+)? Safari\//.test(n)},function(r,e,n){var o=n(3),i=n(248).start;o({target:"String",proto:!0,forced:n(503)},{padStart:function padStart(r){return i(this,r,arguments.length>1?arguments[1]:t)}})},function(t,r,e){var n=e(3),o=e(14),i=e(12),a=e(39),u=e(68),c=e(63),f=o([].push),s=o([].join);n({target:"String",stat:!0},{raw:function raw(t){var r,e,n,o=i(a(t).raw),l=c(o);if(!l)return"";for(r=arguments.length,e=[],n=0;;){if(f(e,u(o[n++])),n===l)return s(e,"");n<r&&f(e,u(arguments[n]))}}})},function(t,r,e){e(3)({target:"String",proto:!0},{repeat:e(249)})},function(r,e,n){var o=n(117),i=n(8),a=n(14),u=n(498),c=n(7),f=n(46),s=n(21),l=n(20),h=n(61),p=n(64),g=n(68),v=n(16),d=n(499),y=n(29),m=n(508),b=n(447),w=n(500),x=n(33)("replace"),S=Math.max,E=Math.min,A=a([].concat),I=a([].push),O=a("".indexOf),R=a("".slice),maybeToString=function(r){return r===t?r:String(r)},M="$0"==="a".replace(/./,"$0"),T=!!/./[x]&&""===/./[x]("a","$0");u("replace",function(r,e,n){var a=T?"$":"$0";return[function replace(r,n){var o=v(this),a=l(r)?y(r,x):t;return a?i(a,r,o,n):i(e,g(o),r,n)},function(r,i){var u,c,l,v,y,x,M,T,k,P,j,C,N,D,U,_,L=f(this),B=g(r),z=s(i);if(z||(i=g(i)),u=g(b(L)),"string"==typeof i&&!~O(i,a)&&!~O(i,"$<")&&!~O(u,"y")&&(c=n(e,L,B,i)).done)return c.value;for((l=!!~O(u,"g"))&&(v=!!~O(u,"u")||!!~O(u,"v"),L.lastIndex=0),y=[];null!==(x=w(L,B))&&(I(y,x),l);)""===g(x[0])&&(L.lastIndex=d(B,p(L.lastIndex),v));for(M="",T=0,k=0;k<y.length;k++){for(P=g((x=y[k])[0]),j=S(E(h(x.index),B.length),0),C=[],D=1;D<x.length;D++)I(C,maybeToString(x[D]));U=x.groups,z?(_=A([P],C,j,B),U!==t&&I(_,U),N=g(o(i,t,_))):N=m(P,B,j,C,U,i),j>=T&&(M+=R(B,T,j)+N,T=j+P.length)}return M+R(B,T)}]},!!c(function(){var t=/./;return t.exec=function(){var t=[];return t.groups={a:"7"},t},"7"!=="".replace(t,"$<a>")})||!M||T)},function(r,e,n){var o=n(14),i=n(39),a=Math.floor,u=o("".charAt),c=o("".replace),f=o("".slice),s=/\$([$&'`]|\d{1,2}|<[^>]*>)/g,l=/\$([$&'`]|\d{1,2})/g;r.exports=function(r,e,n,o,h,p){var g=n+r.length,v=o.length,d=l;return h!==t&&(h=i(h),d=s),c(p,d,function(i,c){var s,l,p;switch(u(c,0)){case"$":return"$";case"&":return r;case"`":return f(e,0,n);case"'":return f(e,g);case"<":s=h[f(c,1,-1)];break;default:if(0===(l=+c))return i;if(l>v)return 0===(p=a(l/10))?i:p<=v?o[p-1]===t?u(c,1):o[p-1]+u(c,1):i;s=o[l-1]}return s===t?"":s})}},function(r,e,n){var o=n(3),i=n(8),a=n(14),u=n(16),c=n(21),f=n(20),s=n(446),l=n(68),h=n(29),p=n(447),g=n(508),v=n(33),d=n(36),y=v("replace"),m=TypeError,b=a("".indexOf),w=a("".replace),x=a("".slice),S=Math.max;o({target:"String",proto:!0},{replaceAll:function replaceAll(r,e){var n,o,a,v,E,A,I,O,R,M,T=u(this),k=0,P="";if(f(r)){if((n=s(r))&&(o=l(u(p(r))),!~b(o,"g")))throw new m("`.replaceAll` does not allow non-global regexes");if(a=h(r,y))return i(a,r,T,e);if(d&&n)return w(l(T),r,e)}for(v=l(T),E=l(r),(A=c(e))||(e=l(e)),O=S(1,I=E.length),R=b(v,E);-1!==R;)M=A?l(e(E,R,v)):g(E,v,R,[],t,e),P+=x(v,k,R)+M,k=R+I,R=R+O>v.length?-1:b(v,E,R+O);return k<v.length&&(P+=x(v,k)),P}})},function(r,e,n){var o=n(8),i=n(498),a=n(46),u=n(20),c=n(16),f=n(376),s=n(68),l=n(29),h=n(500);i("search",function(r,e,n){return[function search(e){var n,i=c(this),a=u(e)?l(e,r):t;return a?o(a,e,i):(n=s(i),new RegExp(e)[r](n))},function(t){var r,o,i=a(this),u=s(t),c=n(e,i,u);return c.done?c.value:(f(r=i.lastIndex,0)||(i.lastIndex=0),o=h(i,u),f(i.lastIndex,r)||(i.lastIndex=r),null===o?-1:o.index)}]})},function(r,e,n){var o=n(8),i=n(14),a=n(498),u=n(46),c=n(20),f=n(16),s=n(394),l=n(499),h=n(64),p=n(68),g=n(29),v=n(447),d=n(500),y=n(450),m=n(7),b=y.UNSUPPORTED_Y,w=Math.min,x=i([].push),S=i("".slice),E=i("".indexOf),A=!m(function(){var t,r=/(?:)/,e=r.exec;return r.exec=function(){return e.apply(this,arguments)},2!==(t="ab".split(r)).length||"a"!==t[0]||"b"!==t[1]}),I="c"==="abbc".split(/(b)*/)[1]||4!=="test".split(/(?:)/,-1).length||2!=="ab".split(/(?:ab)*/).length||4!==".".split(/(.?)(.?)/).length||".".split(/()()/).length>1||"".split(/.?/).length;a("split",function(r,e,n){var i="0".split(t,0).length?function(r,n){return r===t&&0===n?[]:o(e,this,r,n)}:e;return[function split(e,n){var a=f(this),u=c(e)?g(e,r):t;return u?o(u,e,a,n):o(i,p(a),e,n)},function(r,o){var a,c,f,g,y,m,A,O,R,M,T,k,P=u(this),j=p(r);if(!I&&(a=n(i,P,j,o,i!==e)).done)return a.value;if(c=s(P,RegExp),f=p(v(P)),g=!!~E(f,"u")||!!~E(f,"v"),b?~E(f,"g")||(f+="g"):~E(f,"y")||(f+="y"),y=new c(b?"^(?:"+P.source+")":P,f),0==(m=o===t?4294967295:o>>>0))return[]
;if(0===j.length)return null===d(y,j)?[j]:[];for(A=0,O=0,R=[];O<j.length;)if(y.lastIndex=b?0:O,null===(M=d(y,b?S(j,O):j))||(T=w(h(y.lastIndex+(b?O:0)),j.length))===A)O=l(j,O,g);else{if(x(R,S(j,A,O)),R.length===m)return R;for(k=1;k<=M.length-1;k++)if(x(R,M[k]),R.length===m)return R;O=A=T}return x(R,S(j,A)),R}]},I||!A,b)},function(r,e,n){var o,i=n(3),a=n(85),u=n(5).f,c=n(64),f=n(68),s=n(491),l=n(16),h=n(492),p=n(36),g=a("".slice),v=Math.min,d=h("startsWith");i({target:"String",proto:!0,forced:!!(p||d||(o=u(String.prototype,"startsWith"),!o||o.writable))&&!d},{startsWith:function startsWith(r){var e,n,o=f(l(this));return s(r),e=f(r),n=c(v(arguments.length>1?arguments[1]:t,o.length)),g(o,n,n+e.length)===e}})},function(r,e,n){var o=n(3),i=n(14),a=n(16),u=n(61),c=n(68),f=i("".slice),s=Math.max,l=Math.min;o({target:"String",proto:!0,forced:!"".substr||"b"!=="ab".substr(-1)},{substr:function substr(r,e){var n,o=c(a(this)),i=o.length,h=u(r),p=h<0?s(i+h,0):l(h,i),g=e===t?i:u(e);return g<=0||p>=(n=l(p+g,i))?"":f(o,p,n)}})},function(t,r,e){var n=e(3),o=e(8),i=e(14),a=e(16),u=e(68),c=e(7),f=Array,s=i("".charAt),l=i("".charCodeAt),h=i([].join),p="".toWellFormed,g=p&&c(function(){return"1"!==o(p,1)});n({target:"String",proto:!0,forced:g},{toWellFormed:function toWellFormed(){var t,r,e,n,i=u(a(this));if(g)return o(p,i);for(r=f(t=i.length),e=0;e<t;e++)55296!=(63488&(n=l(i,e)))?r[e]=s(i,e):n>=56320||e+1>=t||56320!=(64512&l(i,e+1))?r[e]="ï¿½":(r[e]=s(i,e),r[++e]=s(i,e));return h(r,"")}})},function(t,r,e){var n=e(3),o=e(340).trim;n({target:"String",proto:!0,forced:e(516)("trim")},{trim:function trim(){return o(this)}})},function(t,r,e){var n=e(49).PROPER,o=e(7),i=e(341);t.exports=function(t){return o(function(){return!!i[t]()||"â€‹Â…á Ž"!=="â€‹Â…á Ž"[t]()||n&&i[t].name!==t})}},function(t,r,e){var n,o;e(518),n=e(3),o=e(519),n({target:"String",proto:!0,name:"trimEnd",forced:"".trimEnd!==o},{trimEnd:o})},function(t,r,e){var n=e(3),o=e(519);n({target:"String",proto:!0,name:"trimEnd",forced:"".trimRight!==o},{trimRight:o})},function(t,r,e){var n=e(340).end,o=e(516);t.exports=o("trimEnd")?function trimEnd(){return n(this)}:"".trimEnd},function(t,r,e){var n,o;e(521),n=e(3),o=e(522),n({target:"String",proto:!0,name:"trimStart",forced:"".trimStart!==o},{trimStart:o})},function(t,r,e){var n=e(3),o=e(522);n({target:"String",proto:!0,name:"trimStart",forced:"".trimLeft!==o},{trimLeft:o})},function(t,r,e){var n=e(340).start,o=e(516);t.exports=o("trimStart")?function trimStart(){return n(this)}:"".trimStart},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("anchor")},{anchor:function anchor(t){return o(this,"a","name",t)}})},function(t,r,e){var n=e(14),o=e(16),i=e(68),a=/"/g,u=n("".replace);t.exports=function(t,r,e,n){var c=i(o(t)),f="<"+r;return""!==e&&(f+=" "+e+'="'+u(i(n),a,"&quot;")+'"'),f+">"+c+"</"+r+">"}},function(t,r,e){var n=e(7);t.exports=function(t){return n(function(){var r=""[t]('"');return r!==r.toLowerCase()||r.split('"').length>3})}},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("big")},{big:function big(){return o(this,"big","","")}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("blink")},{blink:function blink(){return o(this,"blink","","")}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("bold")},{bold:function bold(){return o(this,"b","","")}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("fixed")},{fixed:function fixed(){return o(this,"tt","","")}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("fontcolor")},{fontcolor:function fontcolor(t){return o(this,"font","color",t)}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("fontsize")},{fontsize:function fontsize(t){return o(this,"font","size",t)}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("italics")},{italics:function italics(){return o(this,"i","","")}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("link")},{link:function link(t){return o(this,"a","href",t)}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("small")},{small:function small(){return o(this,"small","","")}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("strike")},{strike:function strike(){return o(this,"strike","","")}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("sub")},{sub:function sub(){return o(this,"sub","","")}})},function(t,r,e){var n=e(3),o=e(524);n({target:"String",proto:!0,forced:e(525)("sup")},{sup:function sup(){return o(this,"sup","","")}})},function(t,r,e){e(539)("Float32",function(t){return function Float32Array(r,e,n){return t(this,r,e,n)}})},function(r,e,n){var o=n(3),i=n(4),a=n(8),u=n(6),c=n(540),f=n(224),s=n(213),l=n(216),h=n(11),p=n(43),g=n(269),v=n(217),d=n(541),y=n(542),m=n(18),b=n(38),w=n(69),x=n(20),S=n(22),E=n(71),A=n(24),I=n(119),O=n(57).f,R=n(543),M=n(83).forEach,T=n(201),k=n(77),P=n(44),j=n(5),C=n(205),N=n(51),D=n(124),U=N.get,_=N.set,L=N.enforce,B=P.f,z=j.f,W=i.RangeError,V=s.ArrayBuffer,H=V.prototype,K=s.DataView,G=f.NATIVE_ARRAY_BUFFER_VIEWS,q=f.TYPED_ARRAY_TAG,J=f.TypedArray,$=f.TypedArrayPrototype,Y=f.isTypedArray,X="BYTES_PER_ELEMENT",Q="Wrong length",addGetter=function(t,r){k(t,r,{configurable:!0,get:function(){return U(this)[r]}})},isArrayBuffer=function(t){var r;return A(H,t)||"ArrayBuffer"===(r=w(t))||"SharedArrayBuffer"===r},isTypedArrayIndex=function(t,r){return Y(t)&&!S(r)&&r in t&&g(+r)&&r>=0},Z=function getOwnPropertyDescriptor(t,r){return r=m(r),isTypedArrayIndex(t,r)?h(2,t[r]):z(t,r)},tt=function defineProperty(t,r,e){return r=m(r),!(isTypedArrayIndex(t,r)&&x(e)&&b(e,"value"))||b(e,"get")||b(e,"set")||e.configurable||b(e,"writable")&&!e.writable||b(e,"enumerable")&&!e.enumerable?B(t,r,e):(t[r]=e.value,t)};u?(G||(j.f=Z,P.f=tt,addGetter($,"buffer"),addGetter($,"byteOffset"),addGetter($,"byteLength"),addGetter($,"length")),o({target:"Object",stat:!0,forced:!G},{getOwnPropertyDescriptor:Z,defineProperty:tt}),r.exports=function(r,e,n){var u,f=r.match(/\d+/)[0]/8,s=r+(n?"Clamped":"")+"Array",h="get"+r,g="set"+r,m=i[s],b=m,w=b&&b.prototype,S={},addElement=function(t,r){B(t,r,{get:function(){return function(t,r){var e=U(t);return e.view[h](r*f+e.byteOffset,!0)}(this,r)},set:function(t){return function(t,r,e){var o=U(t);o.view[g](r*f+o.byteOffset,n?y(e):e,!0)}(this,r,t)},enumerable:!0})};G?c&&(b=e(function(r,e,n,o){return l(r,w),D(x(e)?isArrayBuffer(e)?o!==t?new m(e,d(n,f),o):n!==t?new m(e,d(n,f)):new m(e):Y(e)?C(b,e):a(R,b,e):new m(v(e)),r,b)}),I&&I(b,J),M(O(m),function(t){t in b||p(b,t,m[t])}),b.prototype=w):(b=e(function(r,e,n,o){var i,u,c,s,h,p;if(l(r,w),i=0,u=0,x(e)){if(!isArrayBuffer(e))return Y(e)?C(b,e):a(R,b,e);if(c=e,u=d(n,f),p=e.byteLength,o===t){if(p%f)throw new W(Q);if((s=p-u)<0)throw new W(Q)}else if((s=v(o)*f)+u>p)throw new W(Q);h=s/f}else h=v(e),c=new V(s=h*f);for(_(r,{buffer:c,byteOffset:u,byteLength:s,length:h,view:new K(c)});i<h;)addElement(r,i++)}),I&&I(b,J),w=b.prototype=E($)),w.constructor!==b&&p(w,"constructor",b),L(w).TypedArrayConstructor=b,q&&p(w,q,s),u=b!==m,S[s]=b,o({global:!0,constructor:!0,forced:u,sham:!G},S),X in b||p(b,X,f),X in w||p(w,X,f),T(s)}):r.exports=function(){}},function(r,e,n){var o=n(4),i=n(7),a=n(172),u=n(224).NATIVE_ARRAY_BUFFER_VIEWS,c=o.ArrayBuffer,f=o.Int8Array;r.exports=!u||!i(function(){f(1)})||!i(function(){new f(-1)})||!a(function(t){new f,new f(null),new f(1.5),new f(t)},!0)||i(function(){return 1!==new f(new c(2),1,t).length})},function(t,r,e){var n=e(274),o=RangeError;t.exports=function(t,r){var e=n(t);if(e%r)throw new o("Wrong offset");return e}},function(t,r,e){var n=Math.floor;t.exports=function(t){var r,e=+t;return e!=e||e<=0?0:e>=255?255:(r=n(e))+.5<e?r+1:e<r+.5||r%2==0?r:r+1}},function(r,e,n){var o=n(84),i=n(8),a=n(30),u=n(395),c=n(39),f=n(63),s=n(140),l=n(141),h=n(138),p=n(544),g=n(224).aTypedArrayConstructor,v=n(545);r.exports=function from(r){var e,n,d,y,m,b,w,x,S,E,A=u(this),I=arguments.length,O=I>1?arguments[1]:t,R=O!==t;if(R&&a(O),e=c(r),(n=l(e))&&!h(n))for(E=(S=s(e,n)).next,e=[];!(x=i(E,S)).done;)e.push(x.value);for(R&&I>2&&(O=o(O,arguments[2])),y=f(e),m=new(g(A))(y),b=p(m),d=0;y>d;d++)w=R?O(e[d],d):e[d],m[d]=b?v(w):+w;return m}},function(t,r,e){var n=e(69);t.exports=function(t){var r=n(t);return"BigInt64Array"===r||"BigUint64Array"===r}},function(t,r,e){var n=e(19),o=TypeError;t.exports=function(t){var r=n(t,"number");if("number"==typeof r)throw new o("Can't convert number to bigint");return BigInt(r)}},function(t,r,e){e(539)("Float64",function(t){return function Float64Array(r,e,n){return t(this,r,e,n)}})},function(t,r,e){e(539)("Int8",function(t){return function Int8Array(r,e,n){return t(this,r,e,n)}})},function(t,r,e){e(539)("Int16",function(t){return function Int16Array(r,e,n){return t(this,r,e,n)}})},function(t,r,e){e(539)("Int32",function(t){return function Int32Array(r,e,n){return t(this,r,e,n)}})},function(t,r,e){e(539)("Uint8",function(t){return function Uint8Array(r,e,n){return t(this,r,e,n)}})},function(t,r,e){e(539)("Uint8",function(t){return function Uint8ClampedArray(r,e,n){return t(this,r,e,n)}},!0)},function(t,r,e){e(539)("Uint16",function(t){return function Uint16Array(r,e,n){return t(this,r,e,n)}})},function(t,r,e){e(539)("Uint32",function(t){return function Uint32Array(r,e,n){return t(this,r,e,n)}})},function(r,e,n){var o=n(224),i=n(63),a=n(61),u=o.aTypedArray;(0,o.exportTypedArrayMethod)("at",function at(r){var e=u(this),n=i(e),o=a(r),c=o>=0?o:n+o;return c<0||c>=n?t:e[c]})},function(r,e,n){var o=n(14),i=n(224),a=o(n(152)),u=i.aTypedArray;(0,i.exportTypedArrayMethod)("copyWithin",function copyWithin(r,e){return a(u(this),r,e,arguments.length>2?arguments[2]:t)})},function(r,e,n){var o=n(224),i=n(83).every,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("every",function every(r){return i(a(this),r,arguments.length>1?arguments[1]:t)})},function(r,e,n){var o=n(224),i=n(157),a=n(545),u=n(69),c=n(8),f=n(14),s=n(7),l=o.aTypedArray,h=o.exportTypedArrayMethod,p=f("".slice);h("fill",function fill(r){var e,n=arguments.length;return l(this),e="Big"===p(u(this),0,3)?a(r):+r,c(i,this,e,n>1?arguments[1]:t,n>2?arguments[2]:t)},s(function(){var t=0;return new Int8Array(2).fill({valueOf:function(){return t++}}),1!==t}))},function(r,e,n){var o=n(224),i=n(83).filter,a=n(559),u=o.aTypedArray;(0,o.exportTypedArrayMethod)("filter",function filter(r){var e=i(u(this),r,arguments.length>1?arguments[1]:t);return a(this,e)})},function(t,r,e){var n=e(205),o=e(224).getTypedArrayConstructor;t.exports=function(t,r){return n(o(t),r)}},function(r,e,n){var o=n(224),i=n(83).find,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("find",function find(r){return i(a(this),r,arguments.length>1?arguments[1]:t)})},function(r,e,n){var o=n(224),i=n(83).findIndex,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("findIndex",function findIndex(r){return i(a(this),r,arguments.length>1?arguments[1]:t)})},function(r,e,n){var o=n(224),i=n(162).findLast,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("findLast",function findLast(r){return i(a(this),r,arguments.length>1?arguments[1]:t)})},function(r,e,n){var o=n(224),i=n(162).findLastIndex,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("findLastIndex",function findLastIndex(r){return i(a(this),r,arguments.length>1?arguments[1]:t)})},function(r,e,n){var o=n(224),i=n(83).forEach,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("forEach",function forEach(r){i(a(this),r,arguments.length>1?arguments[1]:t)})},function(t,r,e){var n=e(540);(0,e(224).exportTypedArrayStaticMethod)("from",e(543),n)},function(r,e,n){var o=n(224),i=n(59).includes,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("includes",function includes(r){return i(a(this),r,arguments.length>1?arguments[1]:t)})},function(r,e,n){var o=n(224),i=n(59).indexOf,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("indexOf",function indexOf(r){return i(a(this),r,arguments.length>1?arguments[1]:t)})},function(t,r,e){var n=e(4),o=e(7),i=e(14),a=e(224),u=e(176),c=e(33)("iterator"),f=n.Uint8Array,s=i(u.values),l=i(u.keys),h=i(u.entries),p=a.aTypedArray,g=a.exportTypedArrayMethod,v=f&&f.prototype,d=!o(function(){v[c].call([1])}),y=!!v&&v.values&&v[c]===v.values&&"values"===v.values.name,m=function values(){return s(p(this))};g("entries",function entries(){return h(p(this))},d),g("keys",function keys(){return l(p(this))},d),g("values",m,d||!y,{name:"values"}),g(c,m,d||!y,{name:"values"})},function(t,r,e){var n=e(224),o=e(14),i=n.aTypedArray,a=n.exportTypedArrayMethod,u=o([].join);a("join",function join(t){return u(i(this),t)})},function(t,r,e){var n=e(224),o=e(117),i=e(183),a=n.aTypedArray;(0,n.exportTypedArrayMethod)("lastIndexOf",function lastIndexOf(t){var r=arguments.length;return o(i,a(this),r>1?[t,arguments[1]]:[t])})},function(r,e,n){var o=n(224),i=n(83).map,a=n(559),u=o.aTypedArray;(0,o.exportTypedArrayMethod)("map",function map(r){var e=i(u(this),r,arguments.length>1?arguments[1]:t);return a(this,e)})},function(t,r,e){var n=e(224),o=e(540),i=n.aTypedArrayConstructor;(0,n.exportTypedArrayStaticMethod)("of",function of(){for(var t=0,r=arguments.length,e=new(i(this))(r);r>t;)e[t]=arguments[t++];return e},o)},function(r,e,n){var o=n(224),i=n(188).left,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("reduce",function reduce(r){var e=arguments.length;return i(a(this),r,e,e>1?arguments[1]:t)})},function(r,e,n){var o=n(224),i=n(188).right,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("reduceRight",function reduceRight(r){var e=arguments.length;return i(a(this),r,e,e>1?arguments[1]:t)})},function(t,r,e){var n=e(224),o=n.aTypedArray,i=Math.floor;(0,n.exportTypedArrayMethod)("reverse",function reverse(){for(var t,r=this,e=o(r).length,n=i(e/2),a=0;a<n;)t=r[a],r[a++]=r[--e],r[e]=t;return r})},function(r,e,n){var o=n(4),i=n(8),a=n(224),u=n(63),c=n(541),f=n(39),s=n(7),l=o.RangeError,h=o.Int8Array,p=h&&h.prototype,g=p&&p.set,v=a.aTypedArray,d=a.exportTypedArrayMethod,y=!s(function(){var t=new Uint8ClampedArray(2);return i(g,t,{length:1,0:3},1),3!==t[1]}),m=y&&a.NATIVE_ARRAY_BUFFER_VIEWS&&s(function(){var t=new h(2);return t.set(1),t.set("2",1),0!==t[0]||2!==t[1]});d("set",function set(r){var e,n,o,a,s;if(v(this),e=c(arguments.length>1?arguments[1]:t,1),n=f(r),y)return i(g,this,n,e);if(o=this.length,s=0,(a=u(n))+e>o)throw new l("Wrong length");for(;s<a;)this[e+s]=n[s++]},!y||m)},function(t,r,e){var n=e(224),o=e(7),i=e(76),a=n.aTypedArray,u=n.getTypedArrayConstructor;(0,n.exportTypedArrayMethod)("slice",function slice(t,r){for(var e=i(a(this),t,r),n=u(this),o=0,c=e.length,f=new n(c);c>o;)f[o]=e[o++];return f},o(function(){new Int8Array(1).slice()}))},function(r,e,n){var o=n(224),i=n(83).some,a=o.aTypedArray;(0,o.exportTypedArrayMethod)("some",function some(r){return i(a(this),r,arguments.length>1?arguments[1]:t)})},function(r,e,n){var o=n(4),i=n(85),a=n(7),u=n(30),c=n(196),f=n(224),s=n(197),l=n(198),h=n(27),p=n(199),g=f.aTypedArray,v=f.exportTypedArrayMethod,d=o.Uint16Array,y=d&&i(d.prototype.sort),m=!(!y||a(function(){y(new d(2),null)})&&a(function(){y(new d(2),{})})),b=!!y&&!a(function(){var t,r,e,n;if(h)return h<74;if(s)return s<67;if(l)return!0;if(p)return p<602;for(t=new d(516),r=Array(516),e=0;e<516;e++)n=e%4,t[e]=515-e,r[e]=e-2*n+3;for(y(t,function(t,r){return(t/4|0)-(r/4|0)}),e=0;e<516;e++)if(t[e]!==r[e])return!0});v("sort",function sort(r){return r!==t&&u(r),b?y(this,r):c(g(this),function(r){return function(e,n){return r!==t?+r(e,n)||0:n!=n?e!=e?0:-1:e!=e?1:0===e&&0===n?1/e>0?1/n>0?0:1:1/n>0?-1:0:e>n?1:e<n?-1:0}}(r))},!b||m)},function(r,e,n){var o=n(224),i=n(64),a=n(60),u=o.aTypedArray,c=o.getTypedArrayConstructor;(0,o.exportTypedArrayMethod)("subarray",function subarray(r,e){var n=u(this),o=n.length,f=a(r,o);return new(c(n))(n.buffer,n.byteOffset+f*n.BYTES_PER_ELEMENT,i((e===t?o:a(e,o))-f))})},function(t,r,e){var n=e(4),o=e(117),i=e(224),a=e(7),u=e(76),c=n.Int8Array,f=i.aTypedArray,s=i.exportTypedArrayMethod,l=[].toLocaleString,h=!!c&&a(function(){l.call(new c(1))});s("toLocaleString",function toLocaleString(){return o(l,h?u(f(this)):f(this),u(arguments))},a(function(){return[1,2].toLocaleString()!==new c([1,2]).toLocaleString()})||!a(function(){c.prototype.toLocaleString.call([1,2])}))},function(t,r,e){var n=e(63),o=e(224),i=o.aTypedArray,a=o.getTypedArrayConstructor;(0,o.exportTypedArrayMethod)("toReversed",function toReversed(){for(var t=i(this),r=n(t),e=new(a(t))(r),o=0;o<r;o++)e[o]=t[r-o-1];return e})},function(r,e,n){var o=n(224),i=n(14),a=n(30),u=n(205),c=o.aTypedArray,f=o.getTypedArrayConstructor,s=o.exportTypedArrayMethod,l=i(o.TypedArrayPrototype.sort);s("toSorted",function toSorted(r){var e,n;return r!==t&&a(r),e=c(this),n=u(f(e),e),l(n,r)})},function(t,r,e){var n=e(224).exportTypedArrayMethod,o=e(7),i=e(4),a=e(14),u=i.Uint8Array,c=u&&u.prototype||{},f=[].toString,s=a([].join);o(function(){f.call({})})&&(f=function toString(){return s(this)}),n("toString",f,c.toString!==f)},function(t,r,e){var n=e(224),o=e(544),i=e(63),a=e(61),u=e(545),c=n.aTypedArray,f=n.getTypedArrayConstructor,s=n.exportTypedArrayMethod,l=RangeError,h=function(){try{new Int8Array(1)["with"](2,{valueOf:function(){throw 8}})}catch(t){return 8===t}}(),p=h&&function(){try{new Int8Array(1)["with"](-.5,1)}catch(t){return!0}}();s("with",{"with":function(t,r){var e,n,s=c(this),h=i(s),p=a(t),g=p<0?h+p:p,v=o(s)?u(r):+r;if(g>=h||g<0)throw new l("Incorrect index");for(e=new(f(s))(h),n=0;n<h;n++)e[n]=n===g?v:s[n];return e}}["with"],!h||p)},function(r,e,n){var o=n(3),i=n(4),a=n(205),u=n(587),c=i.Uint8Array,f=!c||!c.fromBase64||!function(){try{return void c.fromBase64("a")}catch(t){}try{c.fromBase64("",null)}catch(t){return!0}}();c&&o({target:"Uint8Array",stat:!0,forced:f},{fromBase64:function fromBase64(r){var e=u(r,arguments.length>1?arguments[1]:t,null,9007199254740991);return a(c,e.bytes)}})},function(r,e,n){var o=n(4),i=n(14),a=n(295),u=n(454),c=n(38),f=n(588),s=n(589),l=n(237),h=f.c2i,p=f.c2iUrl,g=o.SyntaxError,v=o.TypeError,d=o.Array,y=i("".charAt),m=Math.floor,skipAsciiWhitespace=function(t,r){for(var e,n=t.length;r<n&&(" "===(e=y(t,r))||"\t"===e||"\n"===e||"\f"===e||"\r"===e);r++);return r},decodeBase64Chunk=function(t,r,e){var n,o,i=t.length;if(i<4&&(t+=2===i?"AA":"A"),o=[(n=(r[y(t,0)]<<18)+(r[y(t,1)]<<12)+(r[y(t,2)]<<6)+r[y(t,3)])>>16&255,n>>8&255,255&n],2===i){if(e&&0!==o[1])throw new g("Extra bits");return[o[0]]}if(3===i){if(e&&0!==o[2])throw new g("Extra bits");return[o[0],o[1]]}return o},writeBytes=function(t,r,e){var n,o=r.length;for(n=0;n<o;n++)t[e+n]=r[n];return e+o};r.exports=function(r,e,n,o){var i,f,b,w,x,S,E,A,I,O;if(u(r),a(e),i="base64"===s(e)?h:p,(f=e?e.lastChunkHandling:t)===t&&(f="loose"),"loose"!==f&&"strict"!==f&&"stop-before-partial"!==f)throw new v("Incorrect `lastChunkHandling` option");if(n&&l(n.buffer),b=r.length,w=n||d(m(3*b/4)),x=0,S=0,E="",A=0,o)for(;;){if((A=skipAsciiWhitespace(r,A))===b){if(E.length>0){if("stop-before-partial"===f)break;if("loose"!==f)throw new g("Missing padding");if(1===E.length)throw new g("Malformed padding: exactly one additional character");x=writeBytes(w,decodeBase64Chunk(E,i,!1),x)}S=b;break}if(I=y(r,A),++A,"="===I){if(E.length<2)throw new g("Padding is too early");if(A=skipAsciiWhitespace(r,A),2===E.length){if(A===b){if("stop-before-partial"===f)break;throw new g("Malformed padding: only one =")}"="===y(r,A)&&(++A,A=skipAsciiWhitespace(r,A))}if(A<b)throw new g("Unexpected character after padding");x=writeBytes(w,decodeBase64Chunk(E,i,"strict"===f),x),S=b;break}if(!c(i,I))throw new g("Unexpected character");if(1===(O=o-x)&&2===E.length||2===O&&3===E.length)break;if(4===(E+=I).length&&(x=writeBytes(w,decodeBase64Chunk(E,i,!1),x),E="",S=A,x===o))break}return n||(w.length=x),{bytes:w,read:S,written:x}}},function(t,r,e){var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",o=n+"+/",i=n+"-_",inverse=function(t){for(var r={},e=0;e<64;e++)r[t.charAt(e)]=e;return r};t.exports={i2c:o,c2i:inverse(o),i2cUrl:i,c2iUrl:inverse(i)}},function(r,e,n){var o=TypeError;r.exports=function(r){var e=r&&r.alphabet;if(e===t||"base64"===e||"base64url"===e)return e||"base64";throw new o("Incorrect `alphabet` option")}},function(t,r,e){var n=e(3),o=e(4),i=e(454),a=e(591);o.Uint8Array&&n({target:"Uint8Array",stat:!0},{fromHex:function fromHex(t){return a(i(t)).bytes}})},function(t,r,e){var n=e(4),o=e(14),i=n.Uint8Array,a=n.SyntaxError,u=Math.min,c=o("".match);t.exports=function(t,r){var e,n,o,f,s,l=t.length;if(l%2!=0)throw new a("String should be an even number of characters");for(e=r?u(r.length,l/2):l/2,n=r||new i(e),o=c(t,/[\S\s]{2}/g),f=0;f<e;f++){if((s=+("0x"+o[f]+"0"))!=s)throw new a("String should only contain hex characters");n[f]=s>>4}return{bytes:n,read:f<<1}}},function(r,e,n){var o=n(3),i=n(4),a=n(587),u=n(593),c=i.Uint8Array,f=!c||!c.prototype.setFromBase64||!function(){var t=new c([255,255,255,255,255]);try{return void t.setFromBase64("",null)}catch(r){}try{return void t.setFromBase64("a")}catch(r){}try{t.setFromBase64("MjYyZg===")}catch(r){return 50===t[0]&&54===t[1]&&50===t[2]&&255===t[3]&&255===t[4]}}();c&&o({target:"Uint8Array",proto:!0,forced:f},{setFromBase64:function setFromBase64(r){u(this);var e=a(r,arguments.length>1?arguments[1]:t,this,this.length);return{read:e.read,written:e.written}}})},function(t,r,e){var n=e(69),o=TypeError;t.exports=function(t){if("Uint8Array"===n(t))return t;throw new o("Argument is not an Uint8Array")}},function(t,r,e){var n=e(3),o=e(4),i=e(454),a=e(593),u=e(237),c=e(591);o.Uint8Array&&n({target:"Uint8Array",proto:!0,forced:function throwsOnLengthTrackingView(){try{var t=new ArrayBuffer(16,{maxByteLength:1024});new Uint8Array(t).setFromHex("cafed00d")}catch(r){return!0}}()},{setFromHex:function setFromHex(t){a(this),i(t),u(this.buffer);var r=c(t,this).read;return{read:r,written:r/2}}})},function(r,e,n){var o=n(3),i=n(4),a=n(14),u=n(295),c=n(593),f=n(237),s=n(588),l=n(589),h=s.i2c,p=s.i2cUrl,g=Math.floor,v=Math.ceil,d=a("".charAt),y=i.Uint8Array,m=i.Array,b=a([].join),w=!y||!y.prototype.toBase64||!function(){try{(new y).toBase64(null)}catch(t){return!0}}();y&&o({target:"Uint8Array",proto:!0,forced:w},{toBase64:function toBase64(){var r,e,n,o,i,a,s=c(this),y=arguments.length?u(arguments[0]):t,w="base64"===l(y)?h:p,x=!!y&&!!y.omitPadding;for(f(this.buffer),r=0,e=s.length,n=m(x?4*g(e/3)+(e%3?e%3+1:0):4*v(e/3)),o=0,a=function(t){return d(w,i>>6*t&63)};r+2<e;r+=3)i=(s[r]<<16)+(s[r+1]<<8)+s[r+2],n[o++]=a(3),n[o++]=a(2),n[o++]=a(1),n[o++]=a(0);return r+2===e?(i=(s[r]<<16)+(s[r+1]<<8),n[o++]=a(3),n[o++]=a(2),n[o++]=a(1),x||(n[o++]="=")):r+1===e&&(i=s[r]<<16,n[o++]=a(3),n[o++]=a(2),x||(n[o++]="=",n[o++]="=")),b(n,"")}})},function(t,r,e){var n=e(3),o=e(4),i=e(14),a=e(593),u=e(237),c=i(1.1.toString),f=i([].join),s=Array,l=o.Uint8Array,h=!l||!l.prototype.toHex||!function(){try{return"ffffffffffffffff"===new l([255,255,255,255,255,255,255,255]).toHex()}catch(t){return!1}}();l&&n({target:"Uint8Array",proto:!0,forced:h},{toHex:function toHex(){var t,r,e,n;for(a(this),u(this.buffer),t=s(this.length),r=0,e=this.length;r<e;r++)n=c(this[r],16),t[r]=1===n.length?"0"+n:n;return f(t,"")}})},function(t,r,e){var n=e(3),o=e(14),i=e(68),a=String.fromCharCode,u=o("".charAt),c=o(/./.exec),f=o("".slice),s=/^[\da-f]{2}$/i,l=/^[\da-f]{4}$/i;n({global:!0},{unescape:function unescape(t){for(var r,e,n=i(t),o="",h=n.length,p=0;p<h;){if("%"===(r=u(n,p++)))if("u"===u(n,p)){if(e=f(n,p+1,p+5),c(l,e)){o+=a(parseInt(e,16)),p+=5;continue}}else if(e=f(n,p,p+2),c(s,e)){o+=a(parseInt(e,16)),p+=2;continue}o+=r}return o}})},function(t,r,e){e(599)},function(r,e,n){var o,i,a,u,c=n(303),f=n(4),s=n(14),l=n(215),h=n(308),p=n(307),g=n(600),v=n(20),d=n(51).enforce,y=n(7),m=n(52),b=Object,w=Array.isArray,x=b.isExtensible,S=b.isFrozen,E=b.isSealed,A=b.freeze,I=b.seal,O=!f.ActiveXObject&&"ActiveXObject"in f,wrapper=function(r){return function WeakMap(){return r(this,arguments.length?arguments[0]:t)}},R=p("WeakMap",wrapper,g),M=R.prototype,T=s(M.set);m&&(O?(o=g.getConstructor(wrapper,"WeakMap",!0),h.enable(),i=s(M["delete"]),a=s(M.has),u=s(M.get),l(M,{"delete":function(t){if(v(t)&&!x(t)){var r=d(this);return r.frozen||(r.frozen=new o),i(this,t)||r.frozen["delete"](t)}return i(this,t)},has:function has(t){if(v(t)&&!x(t)){var r=d(this);return r.frozen||(r.frozen=new o),a(this,t)||r.frozen.has(t)}return a(this,t)},get:function get(t){if(v(t)&&!x(t)){var r=d(this);return r.frozen||(r.frozen=new o),a(this,t)?u(this,t):r.frozen.get(t)}return u(this,t)},set:function set(t,r){if(v(t)&&!x(t)){var e=d(this);e.frozen||(e.frozen=new o),a(this,t)?T(this,t,r):e.frozen.set(t,r)}else T(this,t,r);return this}})):c&&y(function(){var t=A([]);return T(new R,t,1),!S(t)})&&l(M,{set:function set(t,r){var e;return w(t)&&(S(t)?e=A:E(t)&&(e=I)),T(this,t,r),e&&e(t),this}}))},function(t,r,e){var n=e(14),o=e(215),i=e(308).getWeakData,a=e(216),u=e(46),c=e(17),f=e(20),s=e(137),l=e(83),h=e(38),p=e(51),g=p.set,v=p.getterFor,d=l.find,y=l.findIndex,m=n([].splice),b=0,uncaughtFrozenStore=function(t){return t.frozen||(t.frozen=new UncaughtFrozenStore)},UncaughtFrozenStore=function(){this.entries=[]},findUncaughtFrozen=function(t,r){return d(t.entries,function(t){return t[0]===r})};UncaughtFrozenStore.prototype={get:function(t){var r=findUncaughtFrozen(this,t);if(r)return r[1]},has:function(t){return!!findUncaughtFrozen(this,t)},set:function(t,r){var e=findUncaughtFrozen(this,t);e?e[1]=r:this.entries.push([t,r])},"delete":function(t){var r=y(this.entries,function(r){return r[0]===t});return~r&&m(this.entries,r,1),!!~r}},t.exports={getConstructor:function(t,r,e,n){var l=t(function(t,o){a(t,p),g(t,{type:r,id:b++,frozen:null}),c(o)||s(o,t[n],{that:t,AS_ENTRIES:e})}),p=l.prototype,d=v(r),define=function(t,r,e){var n=d(t),o=i(u(r),!0);return!0===o?uncaughtFrozenStore(n).set(r,e):o[n.id]=e,t};return o(p,{"delete":function(t){var r,e=d(this);return!!f(t)&&(!0===(r=i(t))?uncaughtFrozenStore(e)["delete"](t):r&&h(r,e.id)&&delete r[e.id])},has:function has(t){var r,e=d(this);return!!f(t)&&(!0===(r=i(t))?uncaughtFrozenStore(e).has(t):r&&h(r,e.id))}}),o(p,e?{get:function get(t){var r,e=d(this);if(f(t)){if(!0===(r=i(t)))return uncaughtFrozenStore(e).get(t);if(r)return r[e.id]}},set:function set(t,r){return define(this,t,r)}}:{add:function add(t){return define(this,t,!0)}}),l}}},function(t,r,e){var n=e(3),o=e(602),i=e(36),a=o.get,u=o.has,c=o.set;n({target:"WeakMap",proto:!0,real:!0,forced:i},{getOrInsert:function getOrInsert(t,r){return u(this,t)?a(this,t):(c(this,t,r),r)}})},function(t,r,e){var n=e(14),o=WeakMap.prototype;t.exports={WeakMap:WeakMap,set:n(o.set),get:n(o.get),has:n(o.has),remove:n(o["delete"])}},function(t,r,e){var n=e(3),o=e(30),i=e(604),a=e(605),u=e(602),c=e(36),f=u.get,s=u.has,l=u.set;n({target:"WeakMap",proto:!0,real:!0,forced:c||!function(){try{WeakMap.prototype.getOrInsertComputed&&(new WeakMap).getOrInsertComputed(1,function(){throw 1})}catch(t){return t instanceof TypeError}}()},{getOrInsertComputed:function getOrInsertComputed(t,r){if(c||i(this),a(t),o(r),s(this,t))return f(this,t);var e=r(t);return l(this,t,e),e}})},function(t,r,e){var n=e(602).has;t.exports=function(t){return n(t),t}},function(t,r,e){var n=e(602),o=new n.WeakMap,i=n.set,a=n.remove;t.exports=function(t){return i(o,t,1),a(o,t),t}},function(t,r,e){e(607)},function(r,e,n){n(307)("WeakSet",function(r){return function WeakSet(){return r(this,arguments.length?arguments[0]:t)}},n(600))},function(r,e,n){var o=n(3),i=n(83).filterReject,a=n(146);o({target:"Array",proto:!0,forced:!0},{filterOut:function filterOut(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),a("filterOut")},function(r,e,n){var o=n(3),i=n(83).filterReject,a=n(146);o({target:"Array",proto:!0,forced:!0},{filterReject:function filterReject(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),a("filterReject")},function(r,e,n){var o=n(3),i=n(611),a=n(146);o({target:"Array",proto:!0},{group:function group(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),a("group")},function(t,r,e){var n=e(84),o=e(14),i=e(13),a=e(39),u=e(18),c=e(63),f=e(71),s=e(205),l=Array,h=o([].push);t.exports=function(t,r,e,o){for(var p,g,v,d=a(t),y=i(d),m=n(r,e),b=f(null),w=c(y),x=0;w>x;x++)(g=u(m(v=y[x],x,d)))in b?h(b[g],v):b[g]=[v];if(o&&(p=o(d))!==l)for(g in b)b[g]=s(p,b[g]);return b}},function(r,e,n){var o=n(3),i=n(611),a=n(155),u=n(146);o({target:"Array",proto:!0,forced:!a("groupBy")},{groupBy:function groupBy(r){return i(this,r,arguments.length>1?arguments[1]:t)}}),u("groupBy")},function(t,r,e){var n=e(3),o=e(155),i=e(146),a=e(614);n({target:"Array",proto:!0,name:"groupToMap",forced:e(36)||!o("groupByToMap")},{groupByToMap:a}),i("groupByToMap")},function(r,e,n){var o=n(84),i=n(14),a=n(13),u=n(39),c=n(63),f=n(313),s=f.Map,l=f.get,h=f.has,p=f.set,g=i([].push);r.exports=function groupToMap(r){for(var e,n,i=u(this),f=a(i),v=o(r,arguments.length>1?arguments[1]:t),d=new s,y=c(f),m=0;y>m;m++)e=v(n=f[m],m,i),h(d,e)?g(l(d,e),n):p(d,e,[n]);return d}},function(t,r,e){var n=e(3),o=e(146),i=e(614);n({target:"Array",proto:!0,forced:e(36)},{groupToMap:i}),o("groupToMap")},function(r,e,n){var o=n(3),i=n(88),a=Object.isFrozen,isFrozenStringArray=function(r,e){var n,o,u;if(!a||!i(r)||!a(r))return!1;for(n=0,o=r.length;n<o;)if(!("string"==typeof(u=r[n++])||e&&u===t))return!1;return 0!==o};o({target:"Array",stat:!0,sham:!0,forced:!0},{isTemplateObject:function isTemplateObject(t){if(!isFrozenStringArray(t,!0))return!1;var r=t.raw;return isFrozenStringArray(r,!1)&&r.length===t.length}})},function(t,r,e){var n=e(6),o=e(146),i=e(39),a=e(63),u=e(77);n&&(u(Array.prototype,"lastIndex",{configurable:!0,get:function lastIndex(){var t=i(this),r=a(t);return 0===r?0:r-1}}),o("lastIndex"))},function(r,e,n){var o=n(6),i=n(146),a=n(39),u=n(63),c=n(77);o&&(c(Array.prototype,"lastItem",{configurable:!0,get:function lastItem(){var r=a(this),e=u(r);return 0===e?t:r[e-1]},set:function lastItem(t){var r=a(this),e=u(r);return r[0===e?0:e-1]=t}}),i("lastItem"))},function(t,r,e){var n=e(3),o=e(146);n({target:"Array",proto:!0,forced:!0},{uniqueBy:e(620)}),o("uniqueBy")},function(t,r,e){var n=e(30),o=e(17),i=e(63),a=e(39),u=e(90),c=e(313),f=e(621),s=c.Map,l=c.has,h=c.set;t.exports=function uniqueBy(t){var r,e,c,p=a(this),g=i(p),v=[],d=new s,y=o(t)?function(t){return t}:n(t);for(r=0;r<g;r++)c=y(e=p[r]),l(d,c)||h(d,c,e);return r=0,f(d,function(t){u(v,r++,t)}),v}},function(t,r,e){var n=e(14),o=e(470),i=e(313),a=i.Map,u=i.proto,c=n(u.forEach),f=n(u.entries),s=f(new a).next;t.exports=function(t,r,e){return e?o({iterator:f(t),next:s},function(t){return r(t[1],t[0])}):c(t,r)}},function(t,r,e){var n=e(3),o=e(216),i=e(135),a=e(43),u=e(38),c=e(33),f=e(425),s=e(36),l=c("toStringTag"),h=TypeError,p=function AsyncIterator(){if(o(this,f),i(this)===f)throw new h("Abstract class AsyncIterator not directly constructable")};p.prototype=f,u(f,l)||a(f,l,"AsyncIterator"),!s&&u(f,"constructor")&&f.constructor!==Object||a(f,"constructor",p),n({global:!0,constructor:!0,forced:s},{AsyncIterator:p})},function(t,r,e){e(3)({target:"AsyncIterator",name:"indexed",proto:!0,real:!0,forced:!0},{asIndexedPairs:e(624)})},function(t,r,e){var n=e(8),o=e(625),callback=function(t,r){return[r,t]};t.exports=function indexed(){return n(o,this,callback)}},function(r,e,n){var o=n(8),i=n(30),a=n(46),u=n(20),c=n(267),f=n(626),s=n(180),l=n(427),h=f(function(r){var e=this,n=e.iterator,i=e.mapper;return new r(function(c,f){var doneAndReject=function(t){e.done=!0,f(t)},ifAbruptCloseAsyncIterator=function(t){l(n,doneAndReject,t,doneAndReject)};try{r.resolve(a(o(e.next,n))).then(function(n){var o,f,l;try{if(a(n).done)e.done=!0,c(s(t,!0));else{o=n.value;try{f=i(o,e.counter++),l=function(t){c(s(t,!1))},u(f)?r.resolve(f).then(l,ifAbruptCloseAsyncIterator):l(f)}catch(h){ifAbruptCloseAsyncIterator(h)}}}catch(p){doneAndReject(p)}},doneAndReject)}catch(h){doneAndReject(h)}})});r.exports=function map(t){return a(this),i(t),new h(c(this),{mapper:t})}},function(r,e,n){
var o=n(8),i=n(405),a=n(46),u=n(71),c=n(43),f=n(215),s=n(33),l=n(51),h=n(23),p=n(29),g=n(425),v=n(180),d=n(266),y=h("Promise"),m=s("toStringTag"),b="AsyncIteratorHelper",w="WrapForValidAsyncIterator",x=l.set,createAsyncIteratorProxyPrototype=function(r){var e=!r,n=l.getterFor(r?w:b),getStateOrEarlyExit=function(r){var o=i(function(){return n(r)}),a=o.error,u=o.value;return a||e&&u.done?{exit:!0,value:a?y.reject(u):y.resolve(v(t,!0))}:{exit:!1,value:u}};return f(u(g),{next:function next(){var t,r,n=getStateOrEarlyExit(this),o=n.value;return n.exit?o:(r=(t=i(function(){return a(o.nextHandler(y))})).value,t.error?(o.done=!0,e&&d(o),y.reject(r)):e?y.resolve(r).then(function(t){return o.done&&d(o),t},function(t){throw d(o),t}):y.resolve(r))},"return":function(){var n,u,c,f,s,l,h,g,m,b=getStateOrEarlyExit(this),w=b.value;if(b.exit)return w;if(w.done=!0,n=w.iterator,u=w.inner,e&&d(w),s=function(){var e=i(function(){return p(n,"return")});return c=f=e.value,e.error?y.reject(f):c===t?y.resolve(v(t,!0)):(e=i(function(){return o(c,n)}),f=e.value,e.error?y.reject(f):r?y.resolve(f):y.resolve(f).then(function(r){return a(r),v(t,!0)}))},l=function(t){return s().then(function(){throw t},function(){throw t})},u){if(h=u.iterator,(m=i(function(){if(g=p(h,"return"))return o(g,h)})).error)return l(m.value);if(g)return y.resolve(m.value).then(function(t){try{a(t)}catch(r){return l(r)}return s()},l)}return s()}})},S=createAsyncIteratorProxyPrototype(!0),E=createAsyncIteratorProxyPrototype(!1);c(E,m,"Async Iterator Helper"),r.exports=function(t,r){var e=function AsyncIterator(e,n){n?(n.iterator=e.iterator,n.next=e.next):n=e,n.type=r?w:b,n.nextHandler=t,n.counter=0,n.done=!1,x(this,n)};return e.prototype=r?S:E,e}},function(r,e,n){var o=n(3),i=n(8),a=n(46),u=n(267),c=n(273),f=n(274),s=n(626),l=n(180),h=s(function(r){var e=this;return new r(function(n,o){var doneAndReject=function(t){e.done=!0,o(t)},loop=function(){try{r.resolve(a(i(e.next,e.iterator))).then(function(r){try{a(r).done?(e.done=!0,n(l(t,!0))):e.remaining?(e.remaining--,loop()):n(l(r.value,!1))}catch(o){doneAndReject(o)}},doneAndReject)}catch(o){doneAndReject(o)}};loop()})});o({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{drop:function drop(t){a(this);var r=f(c(+t));return new h(u(this),{remaining:r})}})},function(t,r,e){var n=e(3),o=e(426).every;n({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{every:function every(t){return o(this,t)}})},function(r,e,n){var o=n(3),i=n(8),a=n(30),u=n(46),c=n(20),f=n(267),s=n(626),l=n(180),h=n(427),p=s(function(r){var e=this,n=e.iterator,o=e.predicate;return new r(function(a,f){var doneAndReject=function(t){e.done=!0,f(t)},ifAbruptCloseAsyncIterator=function(t){h(n,doneAndReject,t,doneAndReject)},loop=function(){try{r.resolve(u(i(e.next,n))).then(function(n){var i,f,s;try{if(u(n).done)e.done=!0,a(l(t,!0));else{i=n.value;try{f=o(i,e.counter++),s=function(t){t?a(l(i,!1)):loop()},c(f)?r.resolve(f).then(s,ifAbruptCloseAsyncIterator):s(f)}catch(h){ifAbruptCloseAsyncIterator(h)}}}catch(p){doneAndReject(p)}},doneAndReject)}catch(f){doneAndReject(f)}};loop()})});o({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{filter:function filter(t){return u(this),a(t),new p(f(this),{predicate:t})}})},function(t,r,e){var n=e(3),o=e(426).find;n({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{find:function find(t){return o(this,t)}})},function(r,e,n){var o=n(3),i=n(8),a=n(30),u=n(46),c=n(20),f=n(267),s=n(626),l=n(180),h=n(632),p=n(427),g=s(function(r){var e=this,n=e.iterator,o=e.mapper;return new r(function(a,f){var doneAndReject=function(t){e.done=!0,f(t)},ifAbruptCloseAsyncIterator=function(t){p(n,doneAndReject,t,doneAndReject)},outerLoop=function(){try{r.resolve(u(i(e.next,n))).then(function(n){var i,f,s;try{if(u(n).done)e.done=!0,a(l(t,!0));else{i=n.value;try{f=o(i,e.counter++),s=function(t){try{e.inner=h(t),innerLoop()}catch(r){ifAbruptCloseAsyncIterator(r)}},c(f)?r.resolve(f).then(s,ifAbruptCloseAsyncIterator):s(f)}catch(p){ifAbruptCloseAsyncIterator(p)}}}catch(g){doneAndReject(g)}},doneAndReject)}catch(f){doneAndReject(f)}},innerLoop=function(){var t=e.inner;if(t)try{r.resolve(u(i(t.next,t.iterator))).then(function(t){try{u(t).done?(e.inner=null,outerLoop()):a(l(t.value,!1))}catch(r){ifAbruptCloseAsyncIterator(r)}},ifAbruptCloseAsyncIterator)}catch(n){ifAbruptCloseAsyncIterator(n)}else outerLoop()};innerLoop()})});o({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{flatMap:function flatMap(t){return u(this),a(t),new g(f(this),{mapper:t,inner:null})}})},function(r,e,n){var o=n(8),i=n(21),a=n(46),u=n(267),c=n(141),f=n(29),s=n(33),l=n(424),h=s("asyncIterator");r.exports=function(r){var e,n=a(r),s=!0,p=f(n,h);return i(p)||(p=c(n),s=!1),p!==t?e=o(p,n):(e=n,s=!0),a(e),u(s?e:new l(u(e)))}},function(t,r,e){var n=e(3),o=e(426).forEach;n({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{forEach:function forEach(t){return o(this,t)}})},function(t,r,e){var n=e(3),o=e(39),i=e(24),a=e(632),u=e(425),c=e(635);n({target:"AsyncIterator",stat:!0,forced:!0},{from:function from(t){var r=a("string"==typeof t?o(t):t);return i(u,r.iterator)?r.iterator:new c(r)}})},function(t,r,e){var n=e(8),o=e(626);t.exports=o(function(){return n(this.next,this.iterator)},!0)},function(t,r,e){e(3)({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{indexed:e(624)})},function(t,r,e){e(3)({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{map:e(625)})},function(r,e,n){var o=n(3),i=n(8),a=n(30),u=n(46),c=n(20),f=n(23),s=n(267),l=n(427),h=f("Promise"),p=TypeError;o({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{reduce:function reduce(r){var e,n,o,f,g,v;return u(this),a(r),e=s(this),n=e.iterator,o=e.next,g=(f=arguments.length<2)?t:arguments[1],v=0,new h(function(t,e){var ifAbruptCloseAsyncIterator=function(t){l(n,e,t,e)},loop=function(){try{h.resolve(u(i(o,n))).then(function(n){var o,i,a;try{if(u(n).done)f?e(new p("Reduce of empty iterator with no initial value")):t(g);else if(o=n.value,f)f=!1,g=o,v++,loop();else try{i=r(g,o,v++),a=function(t){g=t,loop()},c(i)?h.resolve(i).then(a,ifAbruptCloseAsyncIterator):a(i)}catch(s){ifAbruptCloseAsyncIterator(s)}}catch(l){e(l)}},e)}catch(a){e(a)}};loop()})}})},function(t,r,e){var n=e(3),o=e(426).some;n({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{some:function some(t){return o(this,t)}})},function(r,e,n){var o=n(3),i=n(8),a=n(46),u=n(267),c=n(29),f=n(273),s=n(274),l=n(626),h=n(180),p=l(function(r){var e,n,o=this,u=o.iterator;return o.remaining--?r.resolve(i(o.next,u)).then(function(r){return a(r).done?(o.done=!0,h(t,!0)):h(r.value,!1)}).then(null,function(t){throw o.done=!0,t}):(n=h(t,!0),o.done=!0,(e=c(u,"return"))!==t?r.resolve(i(e,u)).then(function(t){return a(t),n}):n)});o({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{take:function take(t){a(this);var r=s(f(+t));return new p(u(this),{remaining:r})}})},function(r,e,n){var o=n(3),i=n(426).toArray;o({target:"AsyncIterator",proto:!0,real:!0,forced:!0},{toArray:function toArray(){return i(this,t,[])}})},function(t,r,e){var n=e(3),o=e(643);"function"==typeof BigInt&&n({target:"BigInt",stat:!0,forced:!0},{range:function range(t,r,e){return new o(t,r,e,"bigint",BigInt(0),BigInt(1))}})},function(r,e,n){var o=n(51),i=n(178),a=n(180),u=n(17),c=n(20),f=n(77),s=n(6),l="Incorrect Iterator.range arguments",h="NumericRangeIterator",p=o.set,g=o.getterFor(h),v=RangeError,d=TypeError,y=i(function NumericRangeIterator(r,e,n,o,i,a){var f,g,y;if(r!=r||e!=e)throw new v(l);if(typeof r!=o||e!==Infinity&&e!==-Infinity&&typeof e!=o)throw new d(l);if(r===Infinity||r===-Infinity)throw new v(l);if(f=e>r,g=!1,u(n))y=t;else if(c(n))y=n.step,g=!!n.inclusive;else{if(typeof n!=o)throw new d(l);y=n}if(u(y)&&(y=f?a:-a),typeof y!=o)throw new d(l);if(y!=y||y===Infinity||y===-Infinity||y===i&&r!==e)throw new v(l);p(this,{type:h,start:r,end:e,step:y,inclusive:g,hitsEnd:e>r!=y>i,currentCount:i,zero:i}),s||(this.start=r,this.end=e,this.step=y,this.inclusive=g)},h,function next(){var r,e,n,o,i=g(this);return i.hitsEnd?a(t,!0):(e=i.end,(n=(r=i.start)+i.step*i.currentCount++)===e&&(i.hitsEnd=!0),o=i.inclusive,(e>r?o?n>e:n>=e:o?e>n:e>=n)?(i.hitsEnd=!0,a(t,!0)):a(n,!1))}),addGetter=function(t){f(y.prototype,t,{get:function(){return g(this)[t]},set:function(){},configurable:!0,enumerable:!1})};s&&(addGetter("start"),addGetter("end"),addGetter("inclusive"),addGetter("step")),r.exports=y},function(t,r,e){var n=e(3),o=e(117),i=e(645),a=e(23),u=e(71),c=Object,initializer=function(){var t=a("Object","freeze");return t?t(u(null)):u(null)};n({global:!0,forced:!0},{compositeKey:function compositeKey(){return o(i,c,arguments).get("object",initializer)}})},function(t,r,e){var n,o,i,a,u,c,f,s,l;e(305),e(598),n=e(23),o=e(71),i=e(20),a=Object,u=TypeError,c=n("Map"),f=n("WeakMap"),(s=function(){this.object=null,this.symbol=null,this.primitives=null,this.objectsByIndex=o(null)}).prototype.get=function(t,r){return this[t]||(this[t]=r())},s.prototype.next=function(t,r,e){var n=e?this.objectsByIndex[t]||(this.objectsByIndex[t]=new f):this.primitives||(this.primitives=new c),o=n.get(r);return o||n.set(r,o=new s),o},l=new s,t.exports=function(){var t,r,e=l,n=arguments.length;for(t=0;t<n;t++)i(r=arguments[t])&&(e=e.next(t,r,!0));if(this===a&&e===l)throw new u("Composite keys must contain a non-primitive component");for(t=0;t<n;t++)i(r=arguments[t])||(e=e.next(t,r,!1));return e}},function(t,r,e){var n=e(3),o=e(645),i=e(23),a=e(117);n({global:!0,forced:!0},{compositeSymbol:function compositeSymbol(){return 1===arguments.length&&"string"==typeof arguments[0]?i("Symbol")["for"](arguments[0]):a(o,null,arguments).get("symbol",i("Symbol"))}})},function(t,r,e){var n=e(3),o=e(14)(DataView.prototype.getUint8);n({target:"DataView",proto:!0,forced:!0},{getUint8Clamped:function getUint8Clamped(t){return o(this,t)}})},function(t,r,e){var n=e(3),o=e(14),i=e(230),a=e(217),u=e(542),c=o(DataView.prototype.setUint8);n({target:"DataView",proto:!0,forced:!0},{setUint8Clamped:function setUint8Clamped(t,r){c(i(this),a(t),u(r))}})},function(t,r,e){e(3)({target:"Function",proto:!0,forced:!0},{demethodize:e(650)})},function(t,r,e){var n=e(14),o=e(30);t.exports=function demethodize(){return n(o(this))}},function(t,r,e){var n=e(3),o=e(14),i=e(21),a=e(50),u=e(38),c=e(6),f=Object.getOwnPropertyDescriptor,s=/^\s*class\b/,l=o(s.exec);n({target:"Function",stat:!0,sham:!0,forced:!0},{isCallable:function isCallable(t){return i(t)&&!function(t){try{if(!c||!l(s,a(t)))return!1}catch(e){}var r=f(t,"prototype");return!!r&&u(r,"writable")&&!r.writable}(t)}})},function(t,r,e){e(3)({target:"Function",stat:!0,forced:!0},{isConstructor:e(89)})},function(r,e,n){var o=n(33),i=n(44).f,a=o("metadata"),u=Function.prototype;u[a]===t&&i(u,a,{value:null})},function(t,r,e){e(3)({target:"Function",proto:!0,forced:!0,name:"demethodize"},{unThis:e(650)})},function(t,r,e){e(3)({target:"Iterator",name:"indexed",proto:!0,real:!0,forced:!0},{asIndexedPairs:e(656)})},function(t,r,e){var n,o,i;e(287),n=e(8),o=e(179).IteratorPrototype.map,i=function(t,r){return[r,t]},t.exports=function indexed(){return n(o,this,i)}},function(t,r,e){e(3)({target:"Iterator",proto:!0,real:!0,forced:!0},{indexed:e(656)})},function(t,r,e){var n=e(3),o=e(643),i=TypeError;n({target:"Iterator",stat:!0,forced:!0},{range:function range(t,r,e){if("number"==typeof t)return new o(t,r,e,"number",0,1);if("bigint"==typeof t)return new o(t,r,e,"bigint",BigInt(0),BigInt(1));throw new i("Incorrect Iterator.range arguments")}})},function(t,r,e){var n=e(3),o=e(293);n({target:"Iterator",proto:!0,real:!0,forced:!0},{sliding:function sliding(t){return o(this,t,"allow-partial")}})},function(t,r,e){var n=e(3),o=e(46),i=e(424),a=e(635),u=e(267);n({target:"Iterator",proto:!0,real:!0,forced:!0},{toAsync:function toAsync(){return new a(u(new i(u(o(this)))))}})},function(t,r,e){var n=e(3),o=e(662),i=e(313).remove;n({target:"Map",proto:!0,real:!0,forced:!0},{deleteAll:function deleteAll(){var t,r,e,n=o(this),a=!0;for(r=0,e=arguments.length;r<e;r++)t=i(n,arguments[r]),a=a&&t;return!!a}})},function(t,r,e){var n=e(313).has;t.exports=function(t){return n(t),t}},function(t,r,e){var n=e(3),o=e(662),i=e(313),a=i.get,u=i.has,c=i.set;n({target:"Map",proto:!0,real:!0,forced:!0},{emplace:function emplace(t,r){var e,n,i=o(this);return u(i,t)?(e=a(i,t),"update"in r&&(e=r.update(e,t,i),c(i,t,e)),e):(n=r.insert(t,i),c(i,t,n),n)}})},function(r,e,n){var o=n(3),i=n(84),a=n(662),u=n(621);o({target:"Map",proto:!0,real:!0,forced:!0},{every:function every(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t);return!1!==u(e,function(t,r){if(!n(t,r,e))return!1},!0)}})},function(r,e,n){var o=n(3),i=n(84),a=n(662),u=n(313),c=n(621),f=u.Map,s=u.set;o({target:"Map",proto:!0,real:!0,forced:!0},{filter:function filter(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t),o=new f;return c(e,function(t,r){n(t,r,e)&&s(o,r,t)}),o}})},function(r,e,n){var o=n(3),i=n(84),a=n(662),u=n(621);o({target:"Map",proto:!0,real:!0,forced:!0},{find:function find(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t),o=u(e,function(t,r){if(n(t,r,e))return{value:t}},!0);return o&&o.value}})},function(r,e,n){var o=n(3),i=n(84),a=n(662),u=n(621);o({target:"Map",proto:!0,real:!0,forced:!0},{findKey:function findKey(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t),o=u(e,function(t,r){if(n(t,r,e))return{key:r}},!0);return o&&o.key}})},function(t,r,e){var n=e(3),o=e(313);n({target:"Map",stat:!0,forced:!0},{from:e(669)(o.Map,o.set,!0)})},function(r,e,n){var o=n(84),i=n(46),a=n(39),u=n(137);r.exports=function(r,e,n){return function from(c){var f=a(c),s=arguments.length,l=s>1?arguments[1]:t,h=l!==t,p=h?o(l,s>2?arguments[2]:t):t,g=new r,v=0;return u(f,function(t){var r=h?p(t,v++):t;n?e(g,i(r)[0],r[1]):e(g,r)}),g}}},function(t,r,e){var n=e(3),o=e(285),i=e(662),a=e(621);n({target:"Map",proto:!0,real:!0,forced:!0},{includes:function includes(t){return!0===a(i(this),function(r){if(o(r,t))return!0},!0)}})},function(t,r,e){var n=e(3),o=e(8),i=e(137),a=e(21),u=e(30),c=e(313).Map;n({target:"Map",stat:!0,forced:!0},{keyBy:function keyBy(t,r){var e,n=new(a(this)?this:c);return u(r),e=u(n.set),i(t,function(t){o(e,n,r(t),t)}),n}})},function(t,r,e){var n=e(3),o=e(662),i=e(621);n({target:"Map",proto:!0,real:!0,forced:!0},{keyOf:function keyOf(t){var r=i(o(this),function(r,e){if(r===t)return{key:e}},!0);return r&&r.key}})},function(r,e,n){var o=n(3),i=n(84),a=n(662),u=n(313),c=n(621),f=u.Map,s=u.set;o({target:"Map",proto:!0,real:!0,forced:!0},{mapKeys:function mapKeys(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t),o=new f;return c(e,function(t,r){s(o,n(t,r,e),t)}),o}})},function(r,e,n){var o=n(3),i=n(84),a=n(662),u=n(313),c=n(621),f=u.Map,s=u.set;o({target:"Map",proto:!0,real:!0,forced:!0},{mapValues:function mapValues(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t),o=new f;return c(e,function(t,r){s(o,r,n(t,r,e))}),o}})},function(t,r,e){var n=e(3),o=e(662),i=e(137),a=e(313).set;n({target:"Map",proto:!0,real:!0,arity:1,forced:!0},{merge:function merge(t){for(var r=o(this),e=arguments.length,n=0;n<e;)i(arguments[n++],function(t,e){a(r,t,e)},{AS_ENTRIES:!0});return r}})},function(t,r,e){var n=e(3),o=e(313);n({target:"Map",stat:!0,forced:!0},{of:e(677)(o.Map,o.set,!0)})},function(t,r,e){var n=e(46);t.exports=function(t,r,e){return function of(){var o,i,a=new t,u=arguments.length;for(o=0;o<u;o++)i=arguments[o],e?r(a,n(i)[0],i[1]):r(a,i);return a}}},function(r,e,n){var o=n(3),i=n(30),a=n(662),u=n(621),c=TypeError;o({target:"Map",proto:!0,real:!0,forced:!0},{reduce:function reduce(r){var e=a(this),n=arguments.length<2,o=n?t:arguments[1];if(i(r),u(e,function(t,i){n?(n=!1,o=t):o=r(o,t,i,e)}),n)throw new c("Reduce of empty map with no initial value");return o}})},function(r,e,n){var o=n(3),i=n(84),a=n(662),u=n(621);o({target:"Map",proto:!0,real:!0,forced:!0},{some:function some(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t);return!0===u(e,function(t,r){if(n(t,r,e))return!0},!0)}})},function(r,e,n){var o=n(3),i=n(30),a=n(662),u=n(313),c=TypeError,f=u.get,s=u.has,l=u.set;o({target:"Map",proto:!0,real:!0,forced:!0},{update:function update(r,e){var n,o,u=a(this),h=arguments.length;if(i(e),!(n=s(u,r))&&h<3)throw new c("Updating absent value");return o=n?f(u,r):i(h>2?arguments[2]:t)(r,u),l(u,r,e(o,r,u)),u}})},function(t,r,e){e(3)({target:"Map",proto:!0,real:!0,name:"upsert",forced:!0},{updateOrInsert:e(682)})},function(r,e,n){var o=n(8),i=n(30),a=n(21),u=n(46),c=TypeError;r.exports=function upsert(r,e){var n,f=u(this),s=i(f.get),l=i(f.has),h=i(f.set),p=arguments.length>2?arguments[2]:t;if(!a(e)&&!a(p))throw new c("At least one callback required");return o(l,f,r)?(n=o(s,f,r),a(e)&&(n=e(n),o(h,f,r,n))):a(p)&&(n=p(),o(h,f,r,n)),n}},function(t,r,e){e(3)({target:"Map",proto:!0,real:!0,forced:!0},{upsert:e(682)})},function(t,r,e){e(3)({target:"Math",stat:!0,forced:!0},{clamp:e(685)})},function(t,r,e){var n=e(686),o=Math.min,i=Math.max;t.exports=function clamp(t,r,e){return o(i(n(t),n(r)),n(e))}},function(t,r,e){var n=TypeError;t.exports=function(t){if("number"==typeof t)return t;throw new n("Argument is not a number")}},function(t,r,e){e(3)({target:"Math",stat:!0,nonConfigurable:!0,nonWritable:!0},{DEG_PER_RAD:Math.PI/180})},function(t,r,e){var n=e(3),o=180/Math.PI;n({target:"Math",stat:!0,forced:!0},{degrees:function degrees(t){return t*o}})},function(t,r,e){var n=e(3),o=e(690),i=e(218);n({target:"Math",stat:!0,forced:!0},{fscale:function fscale(t,r,e,n,a){return i(o(t,r,e,n,a))}})},function(t,r,e){t.exports=function scale(t,r,e,n,o){var i=+t,a=+r,u=+e,c=+n,f=+o;return i!=i||a!=a||u!=u||c!=c||f!=f?NaN:i===Infinity||i===-Infinity?i:(i-a)*(f-c)/(u-a)+c}},function(t,r,e){e(3)({target:"Math",stat:!0,forced:!0},{iaddh:function iaddh(t,r,e,n){var o=t>>>0,i=e>>>0;return(r>>>0)+(n>>>0)+((o&i|(o|i)&~(o+i>>>0))>>>31)|0}})},function(t,r,e){e(3)({target:"Math",stat:!0,forced:!0},{imulh:function imulh(t,r){var e=65535,n=+t,o=+r,i=n&e,a=o&e,u=n>>16,c=o>>16,f=(u*a>>>0)+(i*a>>>16);return u*c+(f>>16)+((i*c>>>0)+(f&e)>>16)}})},function(t,r,e){e(3)({target:"Math",stat:!0,forced:!0},{isubh:function isubh(t,r,e,n){var o=t>>>0,i=e>>>0;return(r>>>0)-(n>>>0)-((~o&i|(o^~i)&o-i>>>0)>>>31)|0}})},function(t,r,e){e(3)({target:"Math",stat:!0,nonConfigurable:!0,nonWritable:!0},{RAD_PER_DEG:180/Math.PI})},function(t,r,e){var n=e(3),o=Math.PI/180;n({target:"Math",stat:!0,forced:!0},{radians:function radians(t){return t*o}})},function(t,r,e){e(3)({target:"Math",stat:!0,forced:!0},{scale:e(690)})},function(t,r,e){var n=e(3),o=e(46),i=e(344),a=e(178),u=e(180),c=e(51),f="Seeded Random",s=f+" Generator",l=c.set,h=c.getterFor(s),p=TypeError,g=a(function SeededRandomGenerator(t){l(this,{type:s,seed:t%2147483647})},f,function next(){var t=h(this),r=t.seed=(1103515245*t.seed+12345)%2147483647;return u((1073741823&r)/1073741823,!1)});n({target:"Math",stat:!0,forced:!0},{seededPRNG:function seededPRNG(t){var r=o(t).seed;if(!i(r))throw new p('Math.seededPRNG() argument should have a "seed" field with a finite value.');return new g(r)}})},function(t,r,e){e(3)({target:"Math",stat:!0,forced:!0},{signbit:function signbit(t){var r=+t;return r==r&&0===r?1/r===-Infinity:r<0}})},function(t,r,e){e(3)({target:"Math",stat:!0,forced:!0},{umulh:function umulh(t,r){var e=65535,n=+t,o=+r,i=n&e,a=o&e,u=n>>>16,c=o>>>16,f=(u*a>>>0)+(i*a>>>16);return u*c+(f>>>16)+((i*c>>>0)+(f&e)>>>16)}})},function(t,r,e){var n=e(3),o=e(685),i=e(96);n({target:"Number",proto:!0,forced:!0},{clamp:function clamp(t,r){return o(i(this),t,r)}})},function(r,e,n){var o=n(3),i=n(14),a=n(61),u="Invalid number representation",c=RangeError,f=SyntaxError,s=TypeError,l=parseInt,h=Math.pow,p=/^[0-9a-z]+(\.[0-9a-z]+)?$/,g=i("".charAt),v=i("".charCodeAt),d=i(p.exec),y=i(1.1.toString),m=i("".slice),b=i("".split);o({target:"Number",stat:!0,forced:!0},{fromString:function fromString(r,e){var n,o,i,w,x,S=1;if("string"!=typeof r)throw new s(u);if(!r.length)throw new f(u);if("-"===g(r,0)&&(S=-1,!(r=m(r,1)).length))throw new f(u);if((n=e===t?10:a(e))<2||n>36)throw new c("Invalid radix");if(!d(p,r)||!function(t,r){var e,n;for(e=0;e<t.length;e++)if(46!==(n=v(t,e)))if(n>=48&&n<=57){if(n-48>=r)return!1}else{if(!(n>=97&&n<=122))return!1;if(n-97+10>=r)return!1}return!0}(r,n))throw new f(u);if(o=b(r,"."),i=l(o[0],n),o.length>1&&(i+=l(o[1],n)/h(n,o[1].length)),10===n){if(w=r,o.length>1){for(x=o[1];x.length&&"0"===g(x,x.length-1);)x=m(x,0,-1);w=x.length?o[0]+"."+x:o[0]}if(y(i,n)!==w)throw new f(u)}return S*i}})},function(t,r,e){var n=e(3),o=e(643);n({target:"Number",stat:!0,forced:!0},{range:function range(t,r,e){return new o(t,r,e,"number",0,1)}})},function(t,r,e){var n=e(3),o=e(704);n({target:"Object",stat:!0,forced:!0},{iterateEntries:function iterateEntries(t){return new o(t,"entries")}})},function(r,e,n){var o=n(51),i=n(178),a=n(180),u=n(38),c=n(73),f=n(39),s="Object Iterator",l=o.set,h=o.getterFor(s);r.exports=i(function ObjectIterator(t,r){var e=f(t);l(this,{type:s,mode:r,object:e,keys:c(e),index:0})},"Object",function next(){for(var r,e,n=h(this),o=n.keys;;){if(null===o||n.index>=o.length)return n.object=n.keys=null,a(t,!0);if(r=o[n.index++],u(e=n.object,r)){switch(n.mode){case"keys":return a(r,!1);case"values":return a(e[r],!1)}return a([r,e[r]],!1)}}})},function(t,r,e){var n=e(3),o=e(704);n({target:"Object",stat:!0,forced:!0},{iterateKeys:function iterateKeys(t){return new o(t,"keys")}})},function(t,r,e){var n=e(3),o=e(704);n({target:"Object",stat:!0,forced:!0},{iterateValues:function iterateValues(t){return new o(t,"values")}})},function(t,r,e){e(708),e(709),e(710)},function(r,e,n){var o,i,a,u,c=n(3),f=n(8),s=n(6),l=n(201),h=n(30),p=n(46),g=n(216),v=n(21),d=n(17),y=n(20),m=n(29),b=n(47),w=n(215),x=n(77),S=n(404),E=n(33),A=n(51),I=E("observable"),O="Observable",R="Subscription",M="SubscriptionObserver",T=A.getterFor,k=A.set,P=T(O),j=T(R),C=T(M),SubscriptionState=function(t){this.observer=p(t),this.cleanup=null,this.subscriptionObserver=null};SubscriptionState.prototype={type:R,clean:function(){var t=this.cleanup;if(t){this.cleanup=null;try{t()}catch(r){S(r)}}},close:function(){var t;s||(t=this.subscriptionObserver,this.facade.closed=!0,t&&(t.closed=!0)),this.observer=null},isClosed:function(){return null===this.observer}},(o=function(t,r){var e,n,o,a,u=k(this,new SubscriptionState(t));s||(this.closed=!1);try{(e=m(t,"start"))&&f(e,t,this)}catch(c){S(c)}if(!u.isClosed()){n=u.subscriptionObserver=new i(u);try{o=r(n),a=o,d(o)||(u.cleanup=v(o.unsubscribe)?function(){a.unsubscribe()}:h(o))}catch(c){return void n.error(c)}u.isClosed()&&u.clean()}}).prototype=w({},{unsubscribe:function unsubscribe(){var t=j(this);t.isClosed()||(t.close(),t.clean())}}),s&&x(o.prototype,"closed",{configurable:!0,get:function closed(){return j(this).isClosed()}}),(i=function(t){k(this,{type:M,subscriptionState:t}),s||(this.closed=!1)}).prototype=w({},{next:function next(t){var r,e,n=C(this).subscriptionState;if(!n.isClosed()){r=n.observer;try{(e=m(r,"next"))&&f(e,r,t)}catch(o){S(o)}}},error:function error(t){var r,e,n=C(this).subscriptionState;if(!n.isClosed()){r=n.observer,n.close();try{(e=m(r,"error"))?f(e,r,t):S(t)}catch(o){S(o)}n.clean()}},complete:function complete(){var t,r,e=C(this).subscriptionState;if(!e.isClosed()){t=e.observer,e.close();try{(r=m(t,"complete"))&&f(r,t)}catch(n){S(n)}e.clean()}}}),s&&x(i.prototype,"closed",{configurable:!0,get:function closed(){return C(this).subscriptionState.isClosed()}}),w(u=(a=function Observable(t){g(this,u),k(this,{type:O,subscriber:h(t)})}).prototype,{subscribe:function subscribe(r){var e=arguments.length;return new o(v(r)?{next:r,error:e>1?arguments[1]:t,complete:e>2?arguments[2]:t}:y(r)?r:{},P(this).subscriber)}}),b(u,I,function(){return this}),c({global:!0,constructor:!0,forced:!0},{Observable:a}),l(O)},function(t,r,e){var n=e(3),o=e(23),i=e(8),a=e(46),u=e(89),c=e(140),f=e(141),s=e(29),l=e(137),h=e(33)("observable");n({target:"Observable",stat:!0,forced:!0},{from:function from(t){var r,e,n=u(this)?this:o("Observable"),p=s(a(t),h);return p?(r=a(i(p,t))).constructor===n?r:new n(function(t){return r.subscribe(t)}):((e=f(t))||c(t),new n(function(r){l(c(t,e),function(t,e){if(r.next(t),r.closed)return e()},{IS_ITERATOR:!0,INTERRUPTED:!0}),r.complete()}))}})},function(t,r,e){var n=e(3),o=e(23),i=e(89),a=o("Array");n({target:"Observable",stat:!0,forced:!0},{of:function of(){for(var t=i(this)?this:o("Observable"),r=arguments.length,e=a(r),n=0;n<r;)e[n]=arguments[n++];return new t(function(t){for(var n=0;n<r;n++)if(t.next(e[n]),t.closed)return;t.complete()})}})},function(r,e,n){var o=n(3),i=n(30),a=n(46),u=n(8),c=n(90),f=n(23),s=n(5),l=n(408),h=n(405),p=f("Object","create"),g=f("Reflect","ownKeys");o({target:"Promise",stat:!0},{allKeyed:function allKeyed(r){var e=this,n=l.f(e),o=n.resolve,f=n.reject,v=h(function(){var n,l=i(e.resolve),h=g(a(r)),v=[],d=[],y=1,m=0,resolveResult=function(){var t,r=p(null);for(t=0;t<v.length;t++)c(r,v[t],d[t]);o(r)};for(n=0;n<h.length;n++)(function(n){var o,i,a=s.f(r,n);a&&a.enumerable&&(i=!1,y++,v[o=m]=n,d[o]=t,u(l,e,r[n]).then(function(t){i||(i=!0,d[o]=t,--y||resolveResult())},f),m++)})(h[n]);--y||resolveResult()});return v.error&&f(v.value),n.promise}})},function(r,e,n){var o=n(3),i=n(30),a=n(46),u=n(8),c=n(90),f=n(23),s=n(5),l=n(408),h=n(405),p=f("Object","create"),g=f("Reflect","ownKeys");o({target:"Promise",stat:!0},{allSettledKeyed:function allSettledKeyed(r){var e=this,n=l.f(e),o=n.resolve,f=n.reject,v=h(function(){var n,f=i(e.resolve),l=g(a(r)),h=[],v=[],d=1,y=0,resolveResult=function(){var t,r=p(null);for(t=0;t<h.length;t++)c(r,h[t],v[t]);o(r)};for(n=0;n<l.length;n++)(function(n){var o,i,a,c=s.f(r,n);c&&c.enumerable&&(o=function(t){return function(r){a||(a=!0,v[i]=t?{status:"rejected",reason:r}:{status:"fulfilled",value:r},--d||resolveResult())}},a=!1,d++,h[i=y]=n,v[i]=t,u(f,e,r[n]).then(o(!1),o(!0)),y++)})(l[n]);--d||resolveResult()});return v.error&&f(v.value),n.promise}})},function(r,e,n){var o=n(3),i=n(714),a=n(46),u=i.toKey,c=i.set;o({target:"Reflect",stat:!0},{defineMetadata:function defineMetadata(r,e,n){var o=arguments.length<4?t:u(arguments[3]);c(r,e,a(n),o)}})},function(r,e,n){var o,i,a,u,c,f,s,l,h,p,g,v,d;n(305),n(598),o=n(23),i=n(14),a=n(34),u=o("Map"),c=o("WeakMap"),f=i([].push),s=a("metadata"),l=s.store||(s.store=new c),h=function(t,r,e){var n,o=l.get(t);if(!o){if(!e)return;l.set(t,o=new u)}if(!(n=o.get(r))){if(!e)return;o.set(r,n=new u)}return n},p=function(r,e,n){var o=h(e,n,!1);return o!==t&&o.has(r)},g=function(r,e,n){var o=h(e,n,!1);return o===t?t:o.get(r)},v=function(t,r,e,n){h(e,n,!0).set(t,r)},d=function(t,r){var e=h(t,r,!1),n=[];return e&&e.forEach(function(t,r){f(n,r)}),n},r.exports={store:l,getMap:h,has:p,get:g,set:v,keys:d,toKey:function(r){return r===t||"symbol"==typeof r?r:String(r)}}},function(r,e,n){var o=n(3),i=n(714),a=n(46),u=i.toKey,c=i.getMap,f=i.store;o({target:"Reflect",stat:!0},{deleteMetadata:function deleteMetadata(r,e){var n,o=arguments.length<3?t:u(arguments[2]),i=c(a(e),o,!1);return!(i===t||!i["delete"](r))&&(!!i.size||((n=f.get(e))["delete"](o),!!n.size||f["delete"](e)))}})},function(r,e,n){var o=n(3),i=n(714),a=n(46),u=n(135),c=i.has,f=i.get,s=i.toKey,ordinaryGetMetadata=function(r,e,n){var o;return c(r,e,n)?f(r,e,n):null!==(o=u(e))?ordinaryGetMetadata(r,o,n):t};o({target:"Reflect",stat:!0},{getMetadata:function getMetadata(r,e){var n=arguments.length<3?t:s(arguments[2]);return ordinaryGetMetadata(r,a(e),n)}})},function(r,e,n){var o=n(3),i=n(14),a=n(714),u=n(46),c=n(135),f=i(n(620)),s=i([].concat),l=a.keys,h=a.toKey,ordinaryMetadataKeys=function(t,r){var e,n=l(t,r),o=c(t);return null===o?n:(e=ordinaryMetadataKeys(o,r)).length?n.length?f(s(n,e)):e:n};o({target:"Reflect",stat:!0},{getMetadataKeys:function getMetadataKeys(r){var e=arguments.length<2?t:h(arguments[1]);return ordinaryMetadataKeys(u(r),e)}})},function(r,e,n){var o=n(3),i=n(714),a=n(46),u=i.get,c=i.toKey;o({target:"Reflect",stat:!0},{getOwnMetadata:function getOwnMetadata(r,e){var n=arguments.length<3?t:c(arguments[2]);return u(r,a(e),n)}})},function(r,e,n){var o=n(3),i=n(714),a=n(46),u=i.keys,c=i.toKey;o({target:"Reflect",stat:!0},{getOwnMetadataKeys:function getOwnMetadataKeys(r){var e=arguments.length<2?t:c(arguments[1]);return u(a(r),e)}})},function(r,e,n){var o=n(3),i=n(714),a=n(46),u=n(135),c=i.has,f=i.toKey,ordinaryHasMetadata=function(t,r,e){var n;return!!c(t,r,e)||null!==(n=u(r))&&ordinaryHasMetadata(t,n,e)};o({target:"Reflect",stat:!0},{hasMetadata:function hasMetadata(r,e){var n=arguments.length<3?t:f(arguments[2]);return ordinaryHasMetadata(r,a(e),n)}})},function(r,e,n){var o=n(3),i=n(714),a=n(46),u=i.has,c=i.toKey;o({target:"Reflect",stat:!0},{hasOwnMetadata:function hasOwnMetadata(r,e){var n=arguments.length<3?t:c(arguments[2]);return u(r,a(e),n)}})},function(t,r,e){var n=e(3),o=e(714),i=e(46),a=o.toKey,u=o.set;n({target:"Reflect",stat:!0},{metadata:function metadata(t,r){return function decorator(e,n){u(t,r,i(e),a(n))}}})},function(t,r,e){var n=e(3),o=e(466),i=e(467).add;n({target:"Set",proto:!0,real:!0,forced:!0},{addAll:function addAll(){var t,r,e=o(this);for(t=0,r=arguments.length;t<r;t++)i(e,arguments[t]);return e}})},function(t,r,e){var n=e(3),o=e(466),i=e(467).remove;n({target:"Set",proto:!0,real:!0,forced:!0},{deleteAll:function deleteAll(){var t,r,e,n=o(this),a=!0;for(r=0,e=arguments.length;r<e;r++)t=i(n,arguments[r]),a=a&&t;return!!a}})},function(t,r,e){var n=e(3),o=e(8),i=e(726),a=e(465);n({target:"Set",proto:!0,real:!0,forced:!0},{difference:function difference(t){return o(a,this,i(t))}})},function(t,r,e){var n=e(23),o=e(21),i=e(727),a=e(20),u=n("Set");t.exports=function(t){return function(t){return a(t)&&"number"==typeof t.size&&o(t.has)&&o(t.keys)}(t)?t:i(t)?new u(t):t}},function(r,e,n){var o=n(15),i=n(33)("iterator");r.exports=function(r){return r[i]!==t||r["@@iterator"]!==t||"Arguments"===o(r)}},function(r,e,n){var o=n(3),i=n(84),a=n(466),u=n(469);o({target:"Set",proto:!0,real:!0,forced:!0},{every:function every(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t);return!1!==u(e,function(t){if(!n(t,t,e))return!1},!0)}})},function(r,e,n){var o=n(3),i=n(84),a=n(466),u=n(467),c=n(469),f=u.Set,s=u.add;o({target:"Set",proto:!0,real:!0,forced:!0},{filter:function filter(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t),o=new f;return c(e,function(t){n(t,t,e)&&s(o,t)}),o}})},function(r,e,n){var o=n(3),i=n(84),a=n(466),u=n(469);o({target:"Set",proto:!0,real:!0,forced:!0},{find:function find(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t),o=u(e,function(t){if(n(t,t,e))return{value:t}},!0);return o&&o.value}})},function(t,r,e){var n=e(3),o=e(467);n({target:"Set",stat:!0,forced:!0},{from:e(669)(o.Set,o.add,!1)})},function(t,r,e){var n=e(3),o=e(8),i=e(726),a=e(475);n({target:"Set",proto:!0,real:!0,forced:!0},{intersection:function intersection(t){return o(a,this,i(t))}})},function(t,r,e){var n=e(3),o=e(8),i=e(726),a=e(477);n({target:"Set",proto:!0,real:!0,forced:!0},{isDisjointFrom:function isDisjointFrom(t){return o(a,this,i(t))}})},function(t,r,e){var n=e(3),o=e(8),i=e(726),a=e(479);n({target:"Set",proto:!0,real:!0,forced:!0},{isSubsetOf:function isSubsetOf(t){return o(a,this,i(t))}})},function(t,r,e){var n=e(3),o=e(8),i=e(726),a=e(481);n({target:"Set",proto:!0,real:!0,forced:!0},{isSupersetOf:function isSupersetOf(t){return o(a,this,i(t))}})},function(r,e,n){var o=n(3),i=n(14),a=n(466),u=n(469),c=n(68),f=i([].join),s=i([].push);o({target:"Set",proto:!0,real:!0,forced:!0},{join:function join(r){var e=a(this),n=r===t?",":c(r),o=[];return u(e,function(t){s(o,t)}),f(o,n)}})},function(r,e,n){var o=n(3),i=n(84),a=n(466),u=n(467),c=n(469),f=u.Set,s=u.add;o({target:"Set",proto:!0,real:!0,forced:!0},{map:function map(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t),o=new f;return c(e,function(t){s(o,n(t,t,e))}),o}})},function(t,r,e){var n=e(3),o=e(467);n({target:"Set",stat:!0,forced:!0},{of:e(677)(o.Set,o.add,!1)})},function(r,e,n){var o=n(3),i=n(30),a=n(466),u=n(469),c=TypeError;o({target:"Set",proto:!0,real:!0,forced:!0},{
reduce:function reduce(r){var e=a(this),n=arguments.length<2,o=n?t:arguments[1];if(i(r),u(e,function(t){n?(n=!1,o=t):o=r(o,t,t,e)}),n)throw new c("Reduce of empty set with no initial value");return o}})},function(r,e,n){var o=n(3),i=n(84),a=n(466),u=n(469);o({target:"Set",proto:!0,real:!0,forced:!0},{some:function some(r){var e=a(this),n=i(r,arguments.length>1?arguments[1]:t);return!0===u(e,function(t){if(n(t,t,e))return!0},!0)}})},function(t,r,e){var n=e(3),o=e(8),i=e(726),a=e(483);n({target:"Set",proto:!0,real:!0,forced:!0},{symmetricDifference:function symmetricDifference(t){return o(a,this,i(t))}})},function(t,r,e){var n=e(3),o=e(8),i=e(726),a=e(486);n({target:"Set",proto:!0,real:!0,forced:!0},{union:function union(t){return o(a,this,i(t))}})},function(r,e,n){var o=n(3),i=n(489).charAt,a=n(16),u=n(61),c=n(68);o({target:"String",proto:!0,forced:!0},{at:function at(r){var e=c(a(this)),n=e.length,o=u(r),f=o>=0?o:n+o;return f<0||f>=n?t:i(e,f)}})},function(t,r,e){e(3)({target:"String",stat:!0,forced:!0},{cooked:e(745)})},function(r,e,n){var o=n(14),i=n(12),a=n(68),u=n(63),c=TypeError,f=o([].push),s=o([].join);r.exports=function cooked(r){var e,n,o,l,h=i(r),p=u(h);if(!p)return"";for(e=arguments.length,n=[],o=0;;){if((l=h[o++])===t)throw new c("Incorrect template");if(f(n,a(l)),o===p)return s(n,"");o<e&&f(n,a(arguments[o]))}}},function(r,e,n){var o=n(3),i=n(178),a=n(180),u=n(16),c=n(68),f=n(51),s=n(489),l=s.codeAt,h=s.charAt,p="String Iterator",g=f.set,v=f.getterFor(p),d=i(function StringIterator(t){g(this,{type:p,string:t,index:0})},"String",function next(){var r,e=v(this),n=e.string,o=e.index;return o>=n.length?a(t,!0):(r=h(n,o),e.index+=r.length,a({codePoint:l(r,0),position:o},!1))});o({target:"String",proto:!0,forced:!0},{codePoints:function codePoints(){return new d(c(u(this)))}})},function(r,e,n){var o=n(303),i=n(3),a=n(48),u=n(14),c=n(117),f=n(46),s=n(39),l=n(21),h=n(63),p=n(44).f,g=n(76),v=n(602),d=n(745),y=n(748),m=n(341),b=new v.WeakMap,w=v.get,x=v.has,S=v.set,E=Array,A=TypeError,I=Object.freeze||Object,O=Object.isFrozen,R=Math.min,M=u("".charAt),T=u("".slice),k=u("".split),P=u(/./.exec),j=/([\n\u2028\u2029]|\r\n?)/g,C=RegExp("^["+m+"]*"),N=RegExp("[^"+m+"]"),D="Invalid tag",dedentStringsArray=function(t){var r,e,n,o,i,a,u,c,f,l,p,g=s(t),v=h(g),d=E(v),y=E(v),m=0;if(!v)throw new A(D);for(;m<v;m++){if("string"!=typeof(i=g[m]))throw new A(D);d[m]=k(i,j)}for(m=0;m<v;m++){if(a=m+1===v,r=d[m],0===m){if(1===r.length||r[0].length>0)throw new A("Invalid opening line");r[1]=""}if(a){if(1===r.length||P(N,r[r.length-1]))throw new A("Invalid closing line");r[r.length-2]="",r[r.length-1]=""}for(u=2;u<r.length;u+=2)f=u+1===r.length&&!a,l=P(C,c=r[u])[0],f||l.length!==c.length?e=commonLeadingIndentation(l,e):r[u]=""}for(p=e?e.length:0,m=0;m<v;m++){for(n=(r=d[m])[0],o=1;o<r.length;o+=2)n+=r[o]+T(r[o+1],p);y[m]=n}return y},commonLeadingIndentation=function(r,e){var n,o;if(e===t||r===e)return r;for(n=0,o=R(r.length,e.length);n<o&&M(r,n)===M(e,n);n++);return T(r,0,n)},cookStrings=function(t){for(var r=0,e=t.length,n=E(e);r<e;r++)n[r]=y(t[r]);return n},makeDedentTag=function(t){return a(function(r){var e=g(arguments);return e[0]=function(t){var r,e,n=t.raw;if(o&&!O(n))throw new A("Raw template should be frozen");return x(b,n)?w(b,n):(r=dedentStringsArray(n),e=cookStrings(r),p(e,"raw",{value:I(r)}),I(e),S(b,n,e),e)}(f(r)),c(t,this,e)},"")},U=makeDedentTag(d);i({target:"String",stat:!0,forced:!0},{dedent:function dedent(t){return f(t),l(t)?makeDedentTag(t):c(U,this,arguments)}})},function(t,r,e){var n=e(23),o=e(14),i=String.fromCharCode,a=n("String","fromCodePoint"),u=o("".charAt),c=o("".charCodeAt),f=o("".indexOf),s=o("".slice),isDigit=function(t,r){var e=c(t,r);return e>=48&&e<=57},parseHex=function(t,r,e){var n,o;if(e>t.length||r>=e)return-1;for(n=0;r<e;r++){if(-1===(o=hexToInt(c(t,r))))return-1;n=16*n+o}return n},hexToInt=function(t){return t>=48&&t<=57?t-48:t>=97&&t<=102?t-97+10:t>=65&&t<=70?t-65+10:-1};t.exports=function(t){for(var r,e,n,o="",c=0,l=0;(l=f(t,"\\",l))>-1;){if(o+=s(t,c,l),++l===t.length)return;switch(e=u(t,l++)){case"b":o+="\b";break;case"t":o+="\t";break;case"n":o+="\n";break;case"v":o+="\x0B";break;case"f":o+="\f";break;case"r":o+="\r";break;case"\r":l<t.length&&"\n"===u(t,l)&&++l;case"\n":case"\u2028":case"\u2029":break;case"0":if(isDigit(t,l))return;o+="\0";break;case"x":if(-1===(r=parseHex(t,l,l+2)))return;l+=2,o+=i(r);break;case"u":if(l<t.length&&"{"===u(t,l)){if(-1===(n=f(t,"}",++l)))return;r=parseHex(t,l,n),l=n+1}else r=parseHex(t,l,l+4),l+=4;if(-1===r||r>1114111)return;o+=a(r);break;default:if(isDigit(e,0))return;o+=e}c=l}return o+s(t,c)}},function(t,r,e){e(79)("customMatcher")},function(t,r,e){e(3)({target:"Symbol",stat:!0},{isRegisteredSymbol:e(751)})},function(r,e,n){var o=n(23),i=n(14),a=o("Symbol"),u=a.keyFor,c=i(a.prototype.valueOf);r.exports=a.isRegisteredSymbol||function isRegisteredSymbol(r){try{return u(c(r))!==t}catch(e){return!1}}},function(t,r,e){e(3)({target:"Symbol",stat:!0,name:"isRegisteredSymbol"},{isRegistered:e(751)})},function(t,r,e){e(3)({target:"Symbol",stat:!0,forced:!0},{isWellKnownSymbol:e(754)})},function(t,r,e){var n,o,i,a,u=e(34),c=e(23),f=e(14),s=e(22),l=e(33),h=c("Symbol"),p=h.isWellKnownSymbol,g=c("Object","getOwnPropertyNames"),v=f(h.prototype.valueOf),d=u("wks");for(n=0,i=(o=g(h)).length;n<i;n++)try{s(h[a=o[n]])&&l(a)}catch(y){}t.exports=function isWellKnownSymbol(t){var r,e,n,o;if(p&&p(t))return!0;try{for(r=v(t),e=0,o=(n=g(d)).length;e<o;e++)if(d[n[e]]==r)return!0}catch(y){}return!1}},function(t,r,e){e(3)({target:"Symbol",stat:!0,name:"isWellKnownSymbol",forced:!0},{isWellKnown:e(754)})},function(t,r,e){e(79)("matcher")},function(t,r,e){e(79)("metadata")},function(t,r,e){e(79)("metadataKey")},function(t,r,e){e(79)("observable")},function(t,r,e){e(79)("patternMatch")},function(t,r,e){e(79)("replaceAll")},function(r,e,n){var o=n(23),i=n(395),a=n(422),u=n(224),c=n(205),f=u.aTypedArrayConstructor;(0,u.exportTypedArrayStaticMethod)("fromAsync",function fromAsync(r){var e=this,n=arguments.length,u=n>1?arguments[1]:t,s=n>2?arguments[2]:t;return new(o("Promise"))(function(t){i(e),t(a(r,u,s))}).then(function(t){return c(f(e),t)})},!0)},function(r,e,n){var o=n(224),i=n(83).filterReject,a=n(559),u=o.aTypedArray;(0,o.exportTypedArrayMethod)("filterOut",function filterOut(r){var e=i(u(this),r,arguments.length>1?arguments[1]:t);return a(this,e)},!0)},function(r,e,n){var o=n(224),i=n(83).filterReject,a=n(559),u=o.aTypedArray;(0,o.exportTypedArrayMethod)("filterReject",function filterReject(r){var e=i(u(this),r,arguments.length>1?arguments[1]:t);return a(this,e)},!0)},function(r,e,n){var o=n(224),i=n(611),a=o.aTypedArray,u=o.getTypedArrayConstructor;(0,o.exportTypedArrayMethod)("groupBy",function groupBy(r){var e=arguments.length>1?arguments[1]:t;return i(a(this),r,e,u)},!0)},function(t,r,e){var n=e(224),o=e(63),i=e(544),a=e(60),u=e(545),c=e(61),f=n.aTypedArray,s=n.getTypedArrayConstructor,l=Math.max,h=Math.min;(0,n.exportTypedArrayMethod)("toSpliced",function toSpliced(t,r){var e,n,p,g,v,d,y,m,b=f(this),w=s(b),x=o(b),S=a(t,x),E=arguments.length,A=0;if(0===E)e=n=0;else if(1===E)e=0,n=x-S;else if(n=h(l(c(r),0),x-S),e=E-2)for(g=new w(e),p=i(g),m=2;m<E;m++)v=arguments[m],g[m-2]=p?u(v):+v;for(y=new w(d=x+e-n);A<S;A++)y[A]=b[A];for(;A<S+e;A++)y[A]=g[A-S];for(;A<d;A++)y[A]=b[A+n-e];return y},!0)},function(t,r,e){var n=e(14),o=e(224),i=e(205),a=e(620),u=o.aTypedArray,c=o.getTypedArrayConstructor,f=o.exportTypedArrayMethod,s=n(a);f("uniqueBy",function uniqueBy(t){return u(this),i(c(this),s(this,t))},!0)},function(t,r,e){var n=e(3),o=e(604),i=e(602).remove;n({target:"WeakMap",proto:!0,real:!0,forced:!0},{deleteAll:function deleteAll(){var t,r,e,n=o(this),a=!0;for(r=0,e=arguments.length;r<e;r++)t=i(n,arguments[r]),a=a&&t;return!!a}})},function(t,r,e){var n=e(3),o=e(602);n({target:"WeakMap",stat:!0,forced:!0},{from:e(669)(o.WeakMap,o.set,!0)})},function(t,r,e){var n=e(3),o=e(602);n({target:"WeakMap",stat:!0,forced:!0},{of:e(677)(o.WeakMap,o.set,!0)})},function(t,r,e){var n=e(3),o=e(604),i=e(602),a=i.get,u=i.has,c=i.set;n({target:"WeakMap",proto:!0,real:!0,forced:!0},{emplace:function emplace(t,r){var e,n,i=o(this);return u(i,t)?(e=a(i,t),"update"in r&&(e=r.update(e,t,i),c(i,t,e)),e):(n=r.insert(t,i),c(i,t,n),n)}})},function(t,r,e){e(3)({target:"WeakMap",proto:!0,real:!0,forced:!0},{upsert:e(682)})},function(t,r,e){var n=e(3),o=e(774),i=e(775).add;n({target:"WeakSet",proto:!0,real:!0,forced:!0},{addAll:function addAll(){var t,r,e=o(this);for(t=0,r=arguments.length;t<r;t++)i(e,arguments[t]);return e}})},function(t,r,e){var n=e(775).has;t.exports=function(t){return n(t),t}},function(t,r,e){var n=e(14),o=WeakSet.prototype;t.exports={WeakSet:WeakSet,add:n(o.add),has:n(o.has),remove:n(o["delete"])}},function(t,r,e){var n=e(3),o=e(774),i=e(775).remove;n({target:"WeakSet",proto:!0,real:!0,forced:!0},{deleteAll:function deleteAll(){var t,r,e,n=o(this),a=!0;for(r=0,e=arguments.length;r<e;r++)t=i(n,arguments[r]),a=a&&t;return!!a}})},function(t,r,e){var n=e(3),o=e(775);n({target:"WeakSet",stat:!0,forced:!0},{from:e(669)(o.WeakSet,o.add,!1)})},function(t,r,e){var n=e(3),o=e(775);n({target:"WeakSet",stat:!0,forced:!0},{of:e(677)(o.WeakSet,o.add,!1)})},function(t,r,e){var n=e(3),o=e(4),i=e(23),a=e(14),u=e(8),c=e(7),f=e(68),s=e(397),l=e(588).c2i,h=/[^\d+/a-z]/i,p=/[\t\n\f\r ]+/g,g=/[=]{1,2}$/,v=i("atob"),d=Array,y=String.fromCharCode,m=a("".charAt),b=a("".replace),w=a([].join),x=a(h.exec),S=!!v&&!c(function(){return"hi"!==v("aGk=")}),E=S&&c(function(){return""!==v(" ")}),A=S&&!c(function(){v("a")}),I=S&&!c(function(){v()});n({global:!0,bind:!0,enumerable:!0,forced:!S||E||A||I||S&&1!==v.length},{atob:function atob(t){var r,e,n,a,c,I,O,R,M;if(s(arguments.length,1),S&&!E&&!A)return u(v,o,t);if(e=0,n=0,3&(r=b(f(t),p,"")).length||(r=b(r,g,"")),1==(O=3&(a=r.length))||x(h,r))throw new(i("DOMException"))("The string is not correctly encoded","InvalidCharacterError");for(R=new d(3*(a>>2)+(O?O-1:0)),M=0;e<a;)c=m(r,e++),I=3&n?(I<<6)+l[c]:l[c],3&n++&&(R[M++]=y(255&I>>(-2*n&6)));return w(R,"")}})},function(t,r,e){var n=e(3),o=e(4),i=e(23),a=e(14),u=e(8),c=e(7),f=e(68),s=e(397),l=e(588).i2c,h=i("btoa"),p=Array,g=a([].join),v=a("".charAt),d=a("".charCodeAt),y=!!h&&!c(function(){return"aGk="!==h("hi")}),m=y&&!c(function(){h()}),b=y&&c(function(){return"bnVsbA=="!==h(null)});n({global:!0,bind:!0,enumerable:!0,forced:!y||m||b||y&&1!==h.length},{btoa:function btoa(t){var r,e,n,a,c,m,b;if(s(arguments.length,1),y)return u(h,o,f(t));for(r=f(t),e=new p((r.length+2)/3<<2),n=0,a=0,c=l;v(r,a)||(c="=",a%1);){if((b=d(r,a+=3/4))>255)throw new(i("DOMException"))("The string contains characters outside of the Latin1 range","InvalidCharacterError");e[n++]=v(c,63&(m=m<<8|b)>>8-a%1*8)}return g(e,"")}})},function(t,r,e){var n,o=e(4),i=e(782),a=e(783),u=e(168),c=e(43),handlePrototype=function(t){if(t&&t.forEach!==u)try{c(t,"forEach",u)}catch(r){t.forEach=u}};for(n in i)i[n]&&handlePrototype(o[n]&&o[n].prototype);handlePrototype(a)},function(t,r,e){t.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}},function(r,e,n){var o=n(42)("span").classList,i=o&&o.constructor&&o.constructor.prototype;r.exports=i===Object.prototype?t:i},function(t,r,e){var n,o=e(4),i=e(782),a=e(783),u=e(176),c=e(43),f=e(82),s=e(33)("iterator"),l=u.values,handlePrototype=function(t,r){if(t){if(t[s]!==l)try{c(t,s,l)}catch(n){t[s]=l}if(f(t,r,!0),i[r])for(var e in u)if(t[e]!==u[e])try{c(t,e,u[e])}catch(n){t[e]=u[e]}}};for(n in i)handlePrototype(o[n]&&o[n].prototype,n);handlePrototype(a,"DOMTokenList")},function(r,e,n){var o,i,a,u,c,f,s,l,h,p,g=n(3),v=n(23),d=n(239),y=n(7),m=n(71),b=n(11),w=n(44).f,x=n(47),S=n(77),E=n(38),A=n(216),I=n(46),O=n(132),R=n(125),M=n(786),T=n(128),k=n(51),P=n(6),j=n(36),C="DOMException",N="DATA_CLONE_ERR",D=v("Error"),U=v(C)||function(){try{(new(v("MessageChannel")||d("worker_threads").MessageChannel)).port1.postMessage(new WeakMap)}catch(t){if(t.name===N&&25===t.code)return t.constructor}}(),_=U&&U.prototype,L=D.prototype,B=k.set,z=k.getterFor(C),W="stack"in new D(C),codeFor=function(t){return E(M,t)&&M[t].m?M[t].c:0},V=function DOMException(){var r,e,n,o,i;A(this,H),e=R((r=arguments.length)<1?t:arguments[0]),n=R(r<2?t:arguments[1],"Error"),o=codeFor(n),B(this,{type:C,name:n,message:e,code:o}),P||(this.name=n,this.message=e,this.code=o),W&&((i=new D(e)).name=C,w(this,"stack",b(1,T(i.stack,1))))},H=V.prototype=m(L),createGetterDescriptor=function(t){return{enumerable:!0,configurable:!0,get:t}},getterFor=function(t){return createGetterDescriptor(function(){return z(this)[t]})};for(s in P&&(S(H,"code",getterFor("code")),S(H,"message",getterFor("message")),S(H,"name",getterFor("name"))),w(H,"constructor",b(1,V)),i=(o=y(function(){return!(new U instanceof D)}))||y(function(){return L.toString!==O||"2: 1"!==String(new U(1,2))}),a=o||y(function(){return 25!==new U(1,"DataCloneError").code}),g({global:!0,constructor:!0,forced:u=j?i||a||o||25!==U[N]||25!==_[N]:o},{DOMException:u?V:U}),f=(c=v(C)).prototype,i&&(j||U===c)&&x(f,"toString",O),a&&P&&U===c&&S(f,"code",createGetterDescriptor(function(){return codeFor(I(this).name)})),M)E(M,s)&&(h=(l=M[s]).s,p=b(6,l.c),E(c,h)||w(c,h,p),E(f,h)||w(f,h,p))},function(t,r,e){t.exports={IndexSizeError:{s:"INDEX_SIZE_ERR",c:1,m:1},DOMStringSizeError:{s:"DOMSTRING_SIZE_ERR",c:2,m:0},HierarchyRequestError:{s:"HIERARCHY_REQUEST_ERR",c:3,m:1},WrongDocumentError:{s:"WRONG_DOCUMENT_ERR",c:4,m:1},InvalidCharacterError:{s:"INVALID_CHARACTER_ERR",c:5,m:1},NoDataAllowedError:{s:"NO_DATA_ALLOWED_ERR",c:6,m:0},NoModificationAllowedError:{s:"NO_MODIFICATION_ALLOWED_ERR",c:7,m:1},NotFoundError:{s:"NOT_FOUND_ERR",c:8,m:1},NotSupportedError:{s:"NOT_SUPPORTED_ERR",c:9,m:1},InUseAttributeError:{s:"INUSE_ATTRIBUTE_ERR",c:10,m:1},InvalidStateError:{s:"INVALID_STATE_ERR",c:11,m:1},SyntaxError:{s:"SYNTAX_ERR",c:12,m:1},InvalidModificationError:{s:"INVALID_MODIFICATION_ERR",c:13,m:1},NamespaceError:{s:"NAMESPACE_ERR",c:14,m:1},InvalidAccessError:{s:"INVALID_ACCESS_ERR",c:15,m:1},ValidationError:{s:"VALIDATION_ERR",c:16,m:0},TypeMismatchError:{s:"TYPE_MISMATCH_ERR",c:17,m:1},SecurityError:{s:"SECURITY_ERR",c:18,m:1},NetworkError:{s:"NETWORK_ERR",c:19,m:1},AbortError:{s:"ABORT_ERR",c:20,m:1},URLMismatchError:{s:"URL_MISMATCH_ERR",c:21,m:1},QuotaExceededError:{s:"QUOTA_EXCEEDED_ERR",c:22,m:1},TimeoutError:{s:"TIMEOUT_ERR",c:23,m:1},InvalidNodeTypeError:{s:"INVALID_NODE_TYPE_ERR",c:24,m:1},DataCloneError:{s:"DATA_CLONE_ERR",c:25,m:1}}},function(r,e,n){var o,i,a,u,c,f=n(3),s=n(4),l=n(23),h=n(11),p=n(44).f,g=n(38),v=n(216),d=n(124),y=n(125),m=n(786),b=n(128),w=n(6),x=n(36),S="DOMException",E=l("Error"),A=l(S),I=function DOMException(){var r,e,n,o,i;return v(this,O),e=y((r=arguments.length)<1?t:arguments[0]),n=y(r<2?t:arguments[1],"Error"),o=new A(e,n),(i=new E(e)).name=S,p(o,"stack",h(1,b(i.stack,1))),d(o,this,I),o},O=I.prototype=A.prototype,R="stack"in new E(S),M="stack"in new A(1,2),T=A&&w&&Object.getOwnPropertyDescriptor(s,S),k=R&&!!(!T||T.writable&&T.configurable)&&!M;if(f({global:!0,constructor:!0,forced:x||k},{DOMException:k?I:A}),(i=(o=l(S)).prototype).constructor!==o)for(a in x||p(i,"constructor",h(1,o)),m)g(m,a)&&(g(o,c=(u=m[a]).s)||p(o,c,h(6,u.c)))},function(t,r,e){var n=e(23),o="DOMException";e(82)(n(o),o)},function(t,r,e){e(790),e(791)},function(t,r,e){var n=e(3),o=e(4),i=e(396).clear;n({global:!0,bind:!0,enumerable:!0,forced:o.clearImmediate!==i},{clearImmediate:i})},function(t,r,e){var n=e(3),o=e(4),i=e(396).set,a=e(792),u=o.setImmediate?a(i,!1):i;n({global:!0,bind:!0,enumerable:!0,forced:o.setImmediate!==u},{setImmediate:u})},function(t,r,e){var n,o=e(4),i=e(117),a=e(21),u=e(190),c=e(28),f=e(76),s=e(397),l=o.Function,h=/MSIE .\./.test(c)||"BUN"===u&&((n=o.Bun.version.split(".")).length<3||"0"===n[0]&&(n[1]<3||"3"===n[1]&&"0"===n[2]));t.exports=function(t,r){var e=r?2:1;return h?function(n,o){var u=s(arguments.length,1)>e,c=a(n)?n:l(n),h=u?f(arguments,e):[],p=u?function(){i(c,this,h)}:c;return r?t(p,o):t(p)}:t}},function(t,r,e){var n=e(3),o=e(4),i=e(399),a=e(30),u=e(397),c=e(7),f=e(6);n({global:!0,enumerable:!0,dontCallGetSet:!0,forced:c(function(){return f&&1!==Object.getOwnPropertyDescriptor(o,"queueMicrotask").value.length})},{queueMicrotask:function queueMicrotask(t){u(arguments.length,1),i(a(t))}})},function(t,r,e){var n,o=e(3),i=e(4),a=e(77),u=e(6),c=TypeError,f=Object.defineProperty,s=i.self!==i;try{u?(n=Object.getOwnPropertyDescriptor(i,"self"),!s&&n&&n.get&&n.enumerable||a(i,"self",{get:function self(){return i},set:function self(t){if(this!==i)throw new c("Illegal invocation");f(i,"self",{value:t,writable:!0,configurable:!0,enumerable:!0})},configurable:!0,enumerable:!0})):o({global:!0,simple:!0,forced:s},{self:i})}catch(l){}},function(r,e,n){var o,i=n(36),a=n(3),u=n(4),c=n(23),f=n(14),s=n(7),l=n(40),h=n(21),p=n(89),g=n(17),v=n(20),d=n(22),y=n(137),m=n(46),b=n(69),w=n(38),x=n(90),S=n(43),E=n(63),A=n(397),I=n(447),O=n(313),R=n(467),M=n(469),T=n(238),k=n(129),P=n(240),j=u.Object,C=u.Array,N=u.Date,D=u.Error,U=u.TypeError,_=u.PerformanceMark,L=c("DOMException"),B=O.Map,z=O.has,W=O.get,V=O.set,H=R.Set,K=R.add,G=R.has,q=c("Object","keys"),J=f([].push),$=f((!0).valueOf),Y=f(1.1.valueOf),X=f("".valueOf),Q=f(N.prototype.getTime),Z=l("structuredClone"),tt="DataCloneError",rt="Transferring",checkBasicSemantic=function(t){return!s(function(){var r=new u.Set([7]),e=t(r),n=t(j(7));return e===r||!e.has(7)||!v(n)||7!==+n})&&t},checkErrorsCloning=function(t,r){return!s(function(){var e=new r,n=t({a:e,b:e});return!(n&&n.a===n.b&&n.a instanceof r&&n.a.stack===e.stack)})},et=u.structuredClone,nt=i||!checkErrorsCloning(et,D)||!checkErrorsCloning(et,L)||(o=et,!!s(function(){var t=o(new u.AggregateError([1],Z,{cause:3}));return"AggregateError"!==t.name||1!==t.errors[0]||t.message!==Z||3!==t.cause})),ot=!et&&checkBasicSemantic(function(t){return new _(Z,{detail:t}).detail}),it=checkBasicSemantic(et)||ot,throwUncloneable=function(t){throw new L("Uncloneable type: "+t,tt)},throwUnpolyfillable=function(t,r){throw new L((r||"Cloning")+" of "+t+" cannot be properly polyfilled in this engine",tt)},tryNativeRestrictedStructuredClone=function(t,r){return it||throwUnpolyfillable(r),it(t)},cloneBuffer=function(r,e,n){var o,i,a,c,f,s;if(z(e,r))return W(e,r);if("SharedArrayBuffer"===(n||b(r)))o=it?it(r):r;else{(s=u.DataView)||h(r.slice)||throwUnpolyfillable("ArrayBuffer");try{if(h(r.slice)&&!r.resizable)o=r.slice(0);else{i=r.byteLength,o=new ArrayBuffer(i,"maxByteLength"in r?{maxByteLength:r.maxByteLength}:t),a=new s(r),c=new s(o);for(f=0;f<i;f++)c.setUint8(f,a.getUint8(f))}}catch(l){throw new L("ArrayBuffer is detached",tt)}}return V(e,r,o),o},structuredCloneInternal=function(r,e){var n,o,i,a,f,s,l,p,g;if(d(r)&&throwUncloneable("Symbol"),!v(r))return r;if(e){if(z(e,r))return W(e,r)}else e=new B;switch(n=b(r)){case"Array":a=C(E(r));break;case"Object":a={};break;case"Map":a=new B;break;case"Set":a=new H;break;case"RegExp":a=new RegExp(r.source,I(r));break;case"Error":switch(i=r.name){case"AggregateError":a=new(c(i))([]);break;case"EvalError":case"RangeError":case"ReferenceError":case"SuppressedError":case"SyntaxError":case"TypeError":case"URIError":a=new(c(i));break;case"CompileError":case"LinkError":case"RuntimeError":a=new(c("WebAssembly",i));break;default:a=new D}break;case"DOMException":a=new L(r.message,r.name);break;case"ArrayBuffer":case"SharedArrayBuffer":a=cloneBuffer(r,e,n);break;case"DataView":case"Int8Array":case"Uint8Array":case"Uint8ClampedArray":case"Int16Array":case"Uint16Array":case"Int32Array":case"Uint32Array":case"Float16Array":case"Float32Array":case"Float64Array":case"BigInt64Array":case"BigUint64Array":a=function(t,r,e,n,o){var i=u[r];return v(i)||throwUnpolyfillable(r),new i(cloneBuffer(t.buffer,o),e,n)}(r,n,r.byteOffset,l="DataView"===n?r.byteLength:r.length,e);break;case"DOMQuad":try{a=new DOMQuad(structuredCloneInternal(r.p1,e),structuredCloneInternal(r.p2,e),structuredCloneInternal(r.p3,e),structuredCloneInternal(r.p4,e))}catch(y){a=tryNativeRestrictedStructuredClone(r,n)}break;case"File":if(it)try{a=it(r),b(a)!==n&&(a=t)}catch(y){}if(!a)try{a=new File([r],r.name,r)}catch(y){}a||throwUnpolyfillable(n);break;case"FileList":if(f=function(){var t;try{t=new u.DataTransfer}catch(y){try{t=new u.ClipboardEvent("").clipboardData}catch(r){}}return t&&t.items&&t.files?t:null}()){for(s=0,l=E(r);s<l;s++)f.items.add(structuredCloneInternal(r[s],e));a=f.files}else a=tryNativeRestrictedStructuredClone(r,n);break;case"ImageData":try{a=new ImageData(structuredCloneInternal(r.data,e),r.width,r.height,{colorSpace:r.colorSpace})}catch(y){a=tryNativeRestrictedStructuredClone(r,n)}break;default:if(it)a=it(r);else switch(n){case"BigInt":a=j(r.valueOf());break;case"Boolean":a=j($(r));break;case"Number":a=j(Y(r));break;case"String":a=j(X(r));break;case"Date":a=new N(Q(r));break;case"Blob":try{a=r.slice(0,r.size,r.type)}catch(y){throwUnpolyfillable(n)}break;case"DOMPoint":case"DOMPointReadOnly":o=u[n];try{a=o.fromPoint?o.fromPoint(r):new o(r.x,r.y,r.z,r.w)}catch(y){throwUnpolyfillable(n)}break;case"DOMRect":case"DOMRectReadOnly":o=u[n];try{a=o.fromRect?o.fromRect(r):new o(r.x,r.y,r.width,r.height)}catch(y){throwUnpolyfillable(n)}break;case"DOMMatrix":case"DOMMatrixReadOnly":o=u[n];try{a=o.fromMatrix?o.fromMatrix(r):new o(r)}catch(y){throwUnpolyfillable(n)}break;case"AudioData":case"VideoFrame":h(r.clone)||throwUnpolyfillable(n);try{a=r.clone()}catch(y){throwUncloneable(n)}break;case"CropTarget":case"CryptoKey":case"FileSystemDirectoryHandle":case"FileSystemFileHandle":case"FileSystemHandle":case"GPUCompilationInfo":case"GPUCompilationMessage":case"ImageBitmap":case"RTCCertificate":case"WebAssembly.Module":throwUnpolyfillable(n);default:throwUncloneable(n)}}switch(V(e,r,a),n){case"Array":case"Object":for(p=q(r),s=0,l=E(p);s<l;s++)x(a,g=p[s],structuredCloneInternal(r[g],e));break;case"Map":r.forEach(function(t,r){V(a,structuredCloneInternal(r,e),structuredCloneInternal(t,e))});break;case"Set":r.forEach(function(t){K(a,structuredCloneInternal(t,e))});break;case"Error":S(a,"message",structuredCloneInternal(r.message,e)),w(r,"cause")&&S(a,"cause",structuredCloneInternal(r.cause,e)),"AggregateError"===i?a.errors=structuredCloneInternal(r.errors,e):"SuppressedError"===i&&(a.error=structuredCloneInternal(r.error,e),a.suppressed=structuredCloneInternal(r.suppressed,e));case"DOMException":k&&S(a,"stack",structuredCloneInternal(r.stack,e))}return a};a({global:!0,enumerable:!0,sham:!P,forced:nt},{structuredClone:function structuredClone(r){var e,n,o,i=A(arguments.length,1)>1&&!g(arguments[1])?m(arguments[1]):t,a=i?i.transfer:t;return a!==t&&(n=function(r,e){var n,o,i,a,c,f,s,l,g;if(!v(r))throw new U("Transfer option cannot be converted to a sequence");for(n=[],y(r,function(t){J(n,m(t))}),o=0,i=E(n),a=new H;o<i;){if(c=n[o++],f=b(c),l=t,"ArrayBuffer"===f?G(a,c):z(e,c))throw new L("Duplicate transferable",tt);if("ArrayBuffer"!==f){if(P)l=et(c,{transfer:[c]});else switch(f){case"ImageBitmap":p(s=u.OffscreenCanvas)||throwUnpolyfillable(f,rt);try{(g=new s(c.width,c.height)).getContext("bitmaprenderer").transferFromImageBitmap(c),l=g.transferToImageBitmap()}catch(d){}break;case"AudioData":case"VideoFrame":h(c.clone)&&h(c.close)||throwUnpolyfillable(f,rt);try{l=c.clone(),c.close()}catch(d){}break;case"MediaSourceHandle":case"MessagePort":case"MIDIAccess":case"OffscreenCanvas":case"ReadableStream":case"RTCDataChannel":case"TransformStream":case"WebTransportReceiveStream":case"WebTransportSendStream":case"WritableStream":throwUnpolyfillable(f,rt)}if(l===t)throw new L("This object cannot be transferred: "+f,tt);V(e,c,l)}else K(a,c)}return a}(a,e=new B)),o=structuredCloneInternal(r,e),n&&function(t){M(t,function(t){P?et(t,{transfer:[t]}):h(t.transfer)?t.transfer():T?T(t):throwUnpolyfillable("ArrayBuffer",rt)})}(n),o}})},function(t,r,e){e(797),e(798)},function(t,r,e){var n=e(3),o=e(4),i=e(792)(o.setInterval,!0);n({global:!0,bind:!0,forced:o.setInterval!==i},{setInterval:i})},function(t,r,e){var n=e(3),o=e(4),i=e(792)(o.setTimeout,!0);n({global:!0,bind:!0,forced:o.setTimeout!==i},{setTimeout:i})},function(t,r,e){e(800)},function(r,e,n){var o,i,a,u,c,f,s,l,h,p,g,v,d,y,m,b,w,x,S,E,A,I,O,R,M,T,k,P,j,C,N,D,U,_,L,B,z,W,V,H,K,G,q,J,$,Y,X,Q,Z,tt,rt,et,nt,ot,it,ut,ct,ft,st,lt,ht,pt,gt,vt,dt,yt,mt,bt,wt,xt,St,Et,At,It,Ot,Rt,Mt,Tt,kt,Pt,jt,Ct,Nt,Dt,Ft,Ut,_t,Lt,Bt,zt,Wt,Vt,Ht,Kt,Gt,qt,Jt,$t,Yt,Xt,Qt,Zt,tr,rr,er,nr,or,ir,ar,ur,cr;n(496),o=n(3),i=n(6),a=n(801),u=n(4),c=n(84),f=n(14),s=n(47),l=n(77),h=n(216),p=n(38),g=n(358),v=n(170),d=n(76),y=n(489).codeAt,m=n(802),b=n(803),w=n(68),x=n(82),S=n(397),E=n(804),A=n(51),I=A.set,O=A.getterFor("URL"),R=E.URLSearchParams,M=E.getState,T=b.decode,k=b.encode,P=u.URL,j=u.TypeError,C=u.parseInt,N=Math.floor,D=Math.pow,U=String.fromCharCode,_=f("".charAt),L=f(/./.exec),B=f([].join),z=f(1.1.toString),W=f([].pop),V=f([].push),H=f("".replace),K=f([].shift),G=f("".split),q=f("".indexOf),J=f("".slice),$=f("".toLowerCase),Y=f([].unshift),X="Invalid scheme",Q="Invalid host",Z="Invalid port",tt=/[a-z]/i,rt=/[\d+\-.a-z]/i,et=/\d/,nt=/^0x/i,ot=/^[0-7]+$/,it=/^\d+$/,ut=/^[\da-f]+$/i,ct=/[\u0000-\u0020#%/:<>?@[\\\]^|\u007F]/,ft=/[\0\t\n\r #/:<>?@[\\\]^|]/,st=/^[\u0000-\u0020]+/,lt=/(^|[^\u0000-\u0020])[\u0000-\u0020]+$/,ht=/[\t\n\r]/g,pt=/[^\u0000-\u007F]/,vt=function(t){return 173===t||847===t||8203===t||12644===t||65279===t||65440===t||t>=4447&&t<=4448||t>=6068&&t<=6069||t>=6155&&t<=6159||t>=8288&&t<=8292||t>=8298&&t<=8303||t>=65024&&t<=65039||t>=917760&&t<=917999},dt=function(t){return 65533===t||t>=55296&&t<=57343||t>=128&&t<=159||t>=8206&&t<=8207||t>=8232&&t<=8233||t>=8234&&t<=8238||t>=8293&&t<=8297||t>=64976&&t<=65007||!(65534&~t)||t>=57344&&t<=63743||t>=983040&&t<=1114109},yt=function(t){return t>=65281&&t<=65374?t-65248:160===t||5760===t||8239===t||8287===t||12288===t||t>=8192&&t<=8202||t<=65535&&q("Â¨Â¯Â´Â¸Ë˜Ë™ËšË›ËœËÍºÎ„Î…á¾½á¾¿á¿€á¿á¿á¿Žá¿á¿á¿žá¿Ÿá¿­á¿®á¿½á¿¾â€—â€¾â‡âˆâ‰â„€â„â„…â„†â©´ã‚›ã‚œï±žï±Ÿï± ï±¡ï±¢ï±£ï·ºï·»ï¸“ï¸–ï¹‡ï¹ˆï¹‰ï¹Šï¹‹ï¹Œï¹•ï¹–ï¹Ÿï¹¤ï¹¥ï¹¨ï¹ªï¹«ï¹°ï¹²ï¹´ï¹¶ï¹¸ï¹ºï¹¼ï¹¾ï¿£",U(t))>-1?32:t},mt=function(t){var r,e,n,o,i;if(!L(pt,t))return""===t?null:m(t);for(r=v(t),e="",n=0;n<r.length;n++){if(o=y(r[n],0),dt(o))return null;vt(o)||(e+=(i=yt(o))===o?r[n]:U(i))}return""===e?null:m(e)},bt=function(t){var r,e,n=G(t,".");if(""===n[n.length-1]){if(1===n.length)return!1;n.length--}return!!L(it,r=n[n.length-1])||!!L(nt,r)&&(""===(e=J(r,2))||!!L(ut,e))},wt=function(t){var r,e,n,o,i,a,u,c=G(t,".");if(c.length&&""===c[c.length-1]&&c.length--,(r=c.length)>4)return null;for(e=[],n=0;n<r;n++){if(""===(o=c[n]))return null;if(i=10,o.length>1&&"0"===_(o,0)&&(i=L(nt,o)?16:8,o=J(o,8===i?1:2)),""===o)a=0;else{if(!L(10===i?it:8===i?ot:ut,o))return null;a=C(o,i)}V(e,a)}for(n=0;n<r;n++)if(a=e[n],n===r-1){if(a>=D(256,5-r))return null}else if(a>255)return null;for(u=W(e),n=0;n<e.length;n++)u+=e[n]*D(256,3-n);return u},xt=function(t){var r,e,n,o,i,a,u,c=[0,0,0,0,0,0,0,0],f=0,s=null,l=0,chr=function(){return _(t,l)};if(":"===chr()){if(":"!==_(t,1))return;l+=2,s=++f}for(;chr();){if(8===f)return;if(":"!==chr()){for(r=e=0;e<4&&L(ut,chr());)r=16*r+C(chr(),16),l++,e++;if("."===chr()){if(0===e)return;if(l-=e,f>6)return;for(n=0;chr();){if(o=null,n>0){if(!("."===chr()&&n<4))return;l++}if(!L(et,chr()))return;for(;L(et,chr());){if(i=C(chr(),10),null===o)o=i;else{if(0===o)return;o=10*o+i}if(o>255)return;l++}c[f]=256*c[f]+o,2!==++n&&4!==n||f++}if(4!==n)return;break}if(":"===chr()){if(l++,!chr())return}else if(chr())return;c[f++]=r}else{if(null!==s)return;l++,s=++f}}if(null!==s)for(a=f-s,f=7;0!==f&&a>0;)u=c[f],c[f--]=c[s+a-1],c[s+--a]=u;else if(8!==f)return;return c},St=function(t){for(var r=null,e=1,n=null,o=0,i=0;i<8;i++)0!==t[i]?(o>e&&(r=n,e=o),n=null,o=0):(null===n&&(n=i),++o);return o>e?n:r},Et=function(t){var r,e,n,o;if("number"==typeof t){for(r=[],e=0;e<4;e++)Y(r,t%256),t=N(t/256);return B(r,".")}if("object"==typeof t){for(r="",n=St(t),e=0;e<8;e++)o&&0===t[e]||(o&&(o=!1),n===e?(r+=e?":":"::",o=!0):(r+=z(t[e],16),e<7&&(r+=":")));return"["+r+"]"}return t},It=g({},At={},{" ":1,'"':1,"#":1,"<":1,">":1}),Ot=g({},It,{"'":1}),Rt=g({},At,{" ":1,'"':1,"<":1,">":1,"`":1}),Mt=g({},Rt,{"#":1,"?":1,"{":1,"}":1,"^":1}),Tt=g({},Mt,{"/":1,":":1,";":1,"=":1,"@":1,"[":1,"\\":1,"]":1,"^":1,"|":1}),kt=function(t,r){var e=y(t,0);return e>=32&&e<127&&!p(r,t)?t:"'"===t&&p(r,t)?"%27":k(t)},Pt={ftp:21,file:null,http:80,https:443,ws:80,wss:443},jt=function(t,r){var e;return 2===t.length&&L(tt,_(t,0))&&(":"===(e=_(t,1))||!r&&"|"===e)},Ct=function(t){var r;return t.length>1&&jt(J(t,0,2))&&(2===t.length||"/"===(r=_(t,2))||"\\"===r||"?"===r||"#"===r)},Nt=function(t){return"."===t||"%2e"===$(t)},Dt=function(t){return".."===(t=$(t))||"%2e."===t||".%2e"===t||"%2e%2e"===t},Ft={},Ut={},_t={},Lt={},Bt={},zt={},Wt={},Vt={},Ht={},Kt={},Gt={},qt={},Jt={},$t={},Yt={},Xt={},Qt={},Zt={},tr={},rr={},er={},(nr=function(r,e,n){var o,i,a,u=w(r);if(e){if(i=this.parse(u))throw new j(i);this.searchParams=null}else{if(n!==t&&(o=new nr(n,!0)),i=this.parse(u,null,o))throw new j(i);(a=M(new R)).bindURL(this),this.searchParams=a}}).prototype={type:"URL",parse:function(t,r,e){var n,o,i,a,u,c,f,s,l=this,h=r||Ft,g=0,y="",m=!1,b=!1,x=!1;for(t=w(t),r||(l.scheme="",l.username="",l.password="",l.host=null,l.port=null,l.path=[],l.query=null,l.fragment=null,l.cannotBeABaseURL=!1,t=H(t,st,""),t=H(t,lt,"$1")),t=H(t,ht,""),n=v(t);g<=n.length;){switch(o=n[g],h){case Ft:if(!o||!L(tt,o)){if(r)return X;h=_t;continue}y+=$(o),h=Ut;break;case Ut:if(o&&L(rt,o))y+=$(o);else{if(":"!==o){if(r)return X;y="",h=_t,g=0;continue}if(r&&(l.isSpecial()!==p(Pt,y)||"file"===y&&(l.includesCredentials()||null!==l.port)||"file"===l.scheme&&""===l.host))return;if(l.scheme=y,r)return void(l.isSpecial()&&Pt[l.scheme]===l.port&&(l.port=null));y="","file"===l.scheme?h=$t:l.isSpecial()&&e&&e.scheme===l.scheme?h=Lt:l.isSpecial()?h=Vt:"/"===n[g+1]?(h=Bt,g++):(l.cannotBeABaseURL=!0,V(l.path,""),h=tr)}break;case _t:if(!e||e.cannotBeABaseURL&&"#"!==o)return X;if(e.cannotBeABaseURL&&"#"===o){l.scheme=e.scheme,l.path=d(e.path),l.query=e.query,l.fragment="",l.cannotBeABaseURL=!0,h=er;break}h="file"===e.scheme?$t:zt;continue;case Lt:if("/"!==o||"/"!==n[g+1]){h=zt;continue}h=Ht,g++;break;case Bt:if("/"===o){h=Kt;break}h=Zt;continue;case zt:if(l.scheme=e.scheme,o===gt)l.username=e.username,l.password=e.password,l.host=e.host,l.port=e.port,l.path=d(e.path),l.query=e.query;else if("/"===o||"\\"===o&&l.isSpecial())h=Wt;else if("?"===o)l.username=e.username,l.password=e.password,l.host=e.host,l.port=e.port,l.path=d(e.path),l.query="",h=rr;else{if("#"!==o){l.username=e.username,l.password=e.password,l.host=e.host,l.port=e.port,l.path=d(e.path),l.path.length&&l.path.length--,h=Zt;continue}l.username=e.username,l.password=e.password,l.host=e.host,l.port=e.port,l.path=d(e.path),l.query=e.query,l.fragment="",h=er}break;case Wt:if(!l.isSpecial()||"/"!==o&&"\\"!==o){if("/"!==o){l.username=e.username,l.password=e.password,l.host=e.host,l.port=e.port,h=Zt;continue}h=Kt}else h=Ht;break;case Vt:if(h=Ht,"/"!==o||"/"!==n[g+1])continue;g++;break;case Ht:if("/"!==o&&"\\"!==o){h=Kt;continue}break;case Kt:if("@"===o){for(m&&(y="%40"+y),m=!0,i=v(y),u=0;u<i.length;u++)":"!==(c=i[u])||x?(f=kt(c,Tt),x?l.password+=f:l.username+=f):x=!0;y=""}else if(o===gt||"/"===o||"?"===o||"#"===o||"\\"===o&&l.isSpecial()){if(m&&""===y)return"Invalid authority";g-=v(y).length+1,y="",h=Gt}else y+=o;break;case Gt:case qt:if(r&&"file"===l.scheme){h=Xt;continue}if(":"!==o||b){if(o===gt||"/"===o||"?"===o||"#"===o||"\\"===o&&l.isSpecial()){if(l.isSpecial()&&""===y)return Q;if(r&&""===y&&(l.includesCredentials()||null!==l.port))return;if(a=l.parseHost(y))return a;if(y="",h=Qt,
r)return;continue}"["===o?b=!0:"]"===o&&(b=!1),y+=o}else{if(""===y)return Q;if(r===qt)return;if(a=l.parseHost(y))return a;y="",h=Jt}break;case Jt:if(!L(et,o)){if(o===gt||"/"===o||"?"===o||"#"===o||"\\"===o&&l.isSpecial()||r){if(""!==y){if((s=C(y,10))>65535)return Z;l.port=l.isSpecial()&&s===Pt[l.scheme]?null:s,y=""}if(r)return;h=Qt;continue}return Z}y+=o;break;case $t:if(l.scheme="file",l.host="","/"===o||"\\"===o)h=Yt;else{if(!e||"file"!==e.scheme){h=Zt;continue}switch(o){case gt:l.host=e.host,l.path=d(e.path),l.query=e.query;break;case"?":l.host=e.host,l.path=d(e.path),l.query="",h=rr;break;case"#":l.host=e.host,l.path=d(e.path),l.query=e.query,l.fragment="",h=er;break;default:l.host=e.host,Ct(B(d(n,g),""))||(l.path=d(e.path),l.shortenPath()),h=Zt;continue}}break;case Yt:if("/"===o||"\\"===o){h=Xt;break}e&&"file"===e.scheme&&(l.host=e.host,!Ct(B(d(n,g),""))&&jt(e.path[0],!0)&&V(l.path,e.path[0])),h=Zt;continue;case Xt:if(o===gt||"/"===o||"\\"===o||"?"===o||"#"===o){if(!r&&jt(y))h=Zt;else if(""===y){if(l.host="",r)return;h=Qt}else{if(a=l.parseHost(y))return a;if("localhost"===l.host&&(l.host=""),r)return;y="",h=Qt}continue}y+=o;break;case Qt:if(l.isSpecial()){if(h=Zt,"/"!==o&&"\\"!==o)continue}else if(r||"?"!==o)if(r||"#"!==o){if(o!==gt&&(h=Zt,"/"!==o))continue}else l.fragment="",h=er;else l.query="",h=rr;break;case Zt:if(o===gt||"/"===o||"\\"===o&&l.isSpecial()||!r&&("?"===o||"#"===o)){if(Dt(y)?(l.shortenPath(),"/"===o||"\\"===o&&l.isSpecial()||V(l.path,"")):Nt(y)?"/"===o||"\\"===o&&l.isSpecial()||V(l.path,""):("file"===l.scheme&&!l.path.length&&jt(y)&&(null!==l.host&&""!==l.host&&(l.host=""),y=_(y,0)+":"),V(l.path,y)),y="","file"===l.scheme&&(o===gt||"?"===o||"#"===o))for(;l.path.length>1&&""===l.path[0];)K(l.path);"?"===o?(l.query="",h=rr):"#"===o&&(l.fragment="",h=er)}else y+=kt(o,Mt);break;case tr:"?"===o?(l.query="",h=rr):"#"===o?(l.fragment="",h=er):o!==gt&&(l.path[0]+=" "===o?"?"===n[g+1]||"#"===n[g+1]?"%20":" ":kt(o,At));break;case rr:r||"#"!==o?o!==gt&&(l.query+=kt(o,l.isSpecial()?Ot:It)):(l.fragment="",h=er);break;case er:o!==gt&&(l.fragment+=kt(o,Rt))}g++}},parseHost:function(t){var r,e,n;if("["===_(t,0)){if("]"!==_(t,t.length-1))return Q;if(!(r=xt(J(t,1,-1))))return Q;this.host=r}else if(this.isSpecial()){if(null===(t=mt(T(t)))||L(ct,t))return Q;if(bt(t)){if(null===(r=wt(t)))return Q;this.host=r}else this.host=t}else{if(L(ft,t))return Q;for(r="",e=v(t),n=0;n<e.length;n++)r+=kt(e[n],At);this.host=r}},cannotHaveUsernamePasswordPort:function(){return null===this.host||""===this.host||this.cannotBeABaseURL||"file"===this.scheme},includesCredentials:function(){return""!==this.username||""!==this.password},isSpecial:function(){return p(Pt,this.scheme)},shortenPath:function(){var t=this.path,r=t.length;!r||"file"===this.scheme&&1===r&&jt(t[0],!0)||t.length--},serialize:function(){var t=this,r=t.scheme,e=t.username,n=t.password,o=t.host,i=t.port,a=t.path,u=t.query,c=t.fragment,f=r+":";return null!==o?(f+="//",t.includesCredentials()&&(f+=e+(n?":"+n:"")+"@"),f+=Et(o),null!==i&&(f+=":"+i)):"file"===r&&(f+="//"),null===o&&!t.cannotBeABaseURL&&a.length>1&&""===a[0]&&(f+="/."),f+=t.cannotBeABaseURL?a[0]:a.length?"/"+B(a,"/"):"",null!==u&&(f+="?"+u),null!==c&&(f+="#"+c),f},setHref:function(t){var r=this.parse(t);if(r)throw new j(r);this.searchParams.update()},getOrigin:function(){var t=this.scheme,r=this.port;if("blob"===t)try{return new or(this.path[0]).origin}catch(e){return"null"}return"file"!==t&&this.isSpecial()?t+"://"+Et(this.host)+(null!==r?":"+r:""):"null"},getProtocol:function(){return this.scheme+":"},setProtocol:function(t){this.parse(w(t)+":",Ft)},getUsername:function(){return this.username},setUsername:function(t){var r,e=v(w(t));if(!this.cannotHaveUsernamePasswordPort())for(this.username="",r=0;r<e.length;r++)this.username+=kt(e[r],Tt)},getPassword:function(){return this.password},setPassword:function(t){var r,e=v(w(t));if(!this.cannotHaveUsernamePasswordPort())for(this.password="",r=0;r<e.length;r++)this.password+=kt(e[r],Tt)},getHost:function(){var t=this.host,r=this.port;return null===t?"":null===r?Et(t):Et(t)+":"+r},setHost:function(t){this.cannotBeABaseURL||this.parse(t,Gt)},getHostname:function(){var t=this.host;return null===t?"":Et(t)},setHostname:function(t){this.cannotBeABaseURL||this.parse(t,qt)},getPort:function(){var t=this.port;return null===t?"":w(t)},setPort:function(t){this.cannotHaveUsernamePasswordPort()||(""===(t=w(t))?this.port=null:this.parse(t,Jt))},getPathname:function(){var t=this.path;return this.cannotBeABaseURL?t[0]:t.length?"/"+B(t,"/"):""},setPathname:function(t){this.cannotBeABaseURL||(this.path=[],this.parse(t,Qt))},getSearch:function(){var t=this.query;return t?"?"+t:""},setSearch:function(t){""===(t=w(t))?this.query=null:("?"===_(t,0)&&(t=J(t,1)),this.query="",this.parse(t,rr)),this.searchParams.update()},getSearchParams:function(){return this.searchParams.facade},getHash:function(){var t=this.fragment;return t?"#"+t:""},setHash:function(t){""!==(t=w(t))?("#"===_(t,0)&&(t=J(t,1)),this.fragment="",this.parse(t,er)):this.fragment=null},update:function(){this.query=this.searchParams.serialize()||null}},or=function URL(r){var e=h(this,ir),n=S(arguments.length,1)>1?arguments[1]:t,o=I(e,new nr(r,!1,n));i||(e.href=o.serialize(),e.origin=o.getOrigin(),e.protocol=o.getProtocol(),e.username=o.getUsername(),e.password=o.getPassword(),e.host=o.getHost(),e.hostname=o.getHostname(),e.port=o.getPort(),e.pathname=o.getPathname(),e.search=o.getSearch(),e.searchParams=o.getSearchParams(),e.hash=o.getHash())},ir=or.prototype,ar=function(t,r){return{get:function(){return O(this)[t]()},set:r&&function(t){return O(this)[r](t)},configurable:!0,enumerable:!0}},i&&(l(ir,"href",ar("serialize","setHref")),l(ir,"origin",ar("getOrigin")),l(ir,"protocol",ar("getProtocol","setProtocol")),l(ir,"username",ar("getUsername","setUsername")),l(ir,"password",ar("getPassword","setPassword")),l(ir,"host",ar("getHost","setHost")),l(ir,"hostname",ar("getHostname","setHostname")),l(ir,"port",ar("getPort","setPort")),l(ir,"pathname",ar("getPathname","setPathname")),l(ir,"search",ar("getSearch","setSearch")),l(ir,"searchParams",ar("getSearchParams")),l(ir,"hash",ar("getHash","setHash"))),s(ir,"toJSON",function toJSON(){return O(this).serialize()},{enumerable:!0}),s(ir,"toString",function toString(){return O(this).serialize()},{enumerable:!0}),P&&(cr=P.revokeObjectURL,(ur=P.createObjectURL)&&s(or,"createObjectURL",c(ur,P)),cr&&s(or,"revokeObjectURL",c(cr,P))),x(or,"URL"),o({global:!0,constructor:!0,forced:!a,sham:!i},{URL:or})},function(r,e,n){var o=n(7),i=n(33),a=n(6),u=n(36),c=i("iterator");r.exports=!o(function(){var r=new URL("b?a=1&b=2&c=3","https://a"),e=r.searchParams,n=new URLSearchParams("a=1&a=2&b=3"),o="";return r.pathname="c%20d",e.forEach(function(t,r){e["delete"]("b"),o+=r+t}),n["delete"]("a",2),n["delete"]("b",t),u&&(!r.toJSON||!n.has("a",1)||n.has("a",2)||!n.has("a",t)||n.has("b"))||!e.size&&(u||!a)||!e.sort||"https://a/c%20d?a=1&c=3"!==r.href||"3"!==e.get("c")||"a=1"!==String(new URLSearchParams("?a=1"))||!e[c]||"a"!==new URL("https://a@b").username||"b"!==new URLSearchParams(new URLSearchParams("a=b")).get("a")||"xn--e1aybc"!==new URL("https://Ñ‚ÐµÑÑ‚").host||"#%D0%B1"!==new URL("https://a#Ð±").hash||"a1c3"!==o||"x"!==new URL("https://x",t).host})},function(t,r,e){var n=e(14),o=2147483647,i=/[^\0-\u007E]/,a=/[.\u3002\uFF0E\uFF61]/g,u="Overflow: input needs wider integers to process",c=RangeError,f=n(a.exec),s=Math.floor,l=String.fromCharCode,h=n("".charCodeAt),p=n([].join),g=n([].push),v=n("".replace),d=n("".split),y=n("".toLowerCase),digitToBasic=function(t){return t+22+75*(t<26)},adapt=function(t,r,e){var n=0;for(t=e?s(t/700):t>>1,t+=s(t/r);t>455;)t=s(t/35),n+=36;return s(n+36*t/(t+38))},encode=function(t){var r,e,n,i,a,f,v,d,y,m,b,w,x,S,E,A=[];for(r=(t=function(t){for(var r,e,n=[],o=0,i=t.length;o<i;)(r=h(t,o++))>=55296&&r<=56319&&o<i?56320==(64512&(e=h(t,o++)))?g(n,((1023&r)<<10)+(1023&e)+65536):(g(n,r),o--):g(n,r);return n}(t)).length,e=128,n=0,i=72,a=0;a<t.length;a++)(f=t[a])<128&&g(A,l(f));for(d=v=A.length,v&&g(A,"-");d<r;){for(y=o,a=0;a<t.length;a++)(f=t[a])>=e&&f<y&&(y=f);if(y-e>s((o-n)/(m=d+1)))throw new c(u);for(n+=(y-e)*m,e=y,a=0;a<t.length;a++){if((f=t[a])<e&&++n>o)throw new c(u);if(f===e){for(b=n,w=36;!(b<(x=w<=i?1:w>=i+26?26:w-i));)g(A,l(digitToBasic(x+(S=b-x)%(E=36-x)))),b=s(S/E),w+=36;g(A,l(digitToBasic(b))),i=adapt(n,m,d===v),n=0,d++}}n++,e++}return p(A,"")};t.exports=function(t){var r,e,n=[],o=d(v(y(t),a,"."),".");for(r=0;r<o.length;r++)g(n,f(i,e=o[r])?"xn--"+encode(e):e);return p(n,".")}},function(t,r,e){var n,o,i,a,u,c,f,s,l,h,p,g,v,d,y,m,b,w;e(493),n=e(23),o=e(14),i=String.fromCharCode,a=n("String","fromCodePoint"),u=encodeURIComponent,c=parseInt,f=o("".charAt),s=o([].push),l=o("".replace),h=o("".slice),p=o(/./.exec),g="ï¿½",v=/^[0-9a-f]+$/i,d=/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g,y=function(t,r){var e=h(t,r,r+2);return p(v,e)?c(e,16):NaN},m=function(t){var r,e=0;for(r=128;r>0&&0!==(t&r);r>>=1)e++;return e},b=function(t){var r=null,e=t.length;switch(e){case 1:r=t[0];break;case 2:r=(31&t[0])<<6|63&t[1];break;case 3:r=(15&t[0])<<12|(63&t[1])<<6|63&t[2];break;case 4:r=(7&t[0])<<18|(63&t[1])<<12|(63&t[2])<<6|63&t[3]}return null===r||r>1114111||r>=55296&&r<=57343||r<(e>3?65536:e>2?2048:e>1?128:0)?null:r},w=function(t){return 2===t.length?t:g},t.exports={decode:function(t){for(var r,e,n,o,u,c,l,h,p=t.length,v="",d=0;d<p;){if("%"===(r=f(t,d))){if("%"===f(t,d+1)||d+3>p){v+="%",d++;continue}if((e=y(t,d+1))!=e){v+=r,d++;continue}if(d+=2,0===(n=m(e)))r=i(e);else{if(1===n||n>4){v+=g,d++;continue}for(o=[e],u=1;u<n&&!(3+ ++d>p||"%"!==f(t,d))&&!((c=y(t,d+1))!=c||c>191||c<128);){if(1===u){if(224===e&&c<160)break;if(237===e&&c>159)break;if(240===e&&c<144)break;if(244===e&&c>143)break}s(o,c),d+=2,u++}if(o.length!==n){v+=g;continue}if(null===(l=b(o))){for(h=0;h<n;h++)v+=g;d++;continue}r=a(l)}}v+=r,d++}return v},encode:function(t){try{return u(t)}catch(r){return u(l(t,d,w))}}}},function(r,e,n){var o,i,a,u,c,f,s,l,h,p,g,v,d,y,m,b,w,x,S,E,A,I,O,R,M,T,k,P,j,C,N,D,U,_,L,B,z,W,V,H,K,G,q,J,$,Y,X,Q,Z,tt,rt,et,nt,ot,it,ut,ct,ft,st,lt,ht,pt,gt,vt,dt,yt;n(176),o=n(3),i=n(4),a=n(400),u=n(8),c=n(14),f=n(6),s=n(801),l=n(803),h=n(47),p=n(77),g=n(215),v=n(82),d=n(178),y=n(51),m=n(216),b=n(21),w=n(38),x=n(84),S=n(69),E=n(46),A=n(20),I=n(68),O=n(71),R=n(11),M=n(140),T=n(141),k=n(180),P=n(397),j=n(33),C=n(196),N=j("iterator"),U=(D="URLSearchParams")+"Iterator",_=y.set,L=y.getterFor(D),B=y.getterFor(U),z=l.decode,W=l.encode,V=a("fetch"),H=a("Request"),K=a("Headers"),G=H&&H.prototype,q=K&&K.prototype,J=i.TypeError,$=c("".charAt),Y=c([].join),X=c([].push),Q=c("".replace),Z=c([].shift),tt=c([].splice),rt=c("".split),et=c("".slice),nt=/\+/g,ot=function(t){return z(Q(t,nt," "))},it=/[!'()~]|%20/g,ut={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"},ct=function(t){return ut[t]},ft=function(t){return Q(W(t),it,ct)},st=d(function Iterator(t,r){_(this,{type:U,target:L(t).entries,index:0,kind:r})},D,function next(){var r,e=B(this),n=e.target,o=e.index++;if(!n||o>=n.length)return e.target=null,k(t,!0);switch(r=n[o],e.kind){case"keys":return k(r.key,!1);case"values":return k(r.value,!1)}return k([r.key,r.value],!1)},!0),(lt=function(r){this.entries=[],this.url=null,r!==t&&(A(r)?this.parseObject(r):this.parseQuery("string"==typeof r?"?"===$(r,0)?et(r,1):r:I(r)))}).prototype={type:D,bindURL:function(t){this.url=t,this.update()},parseObject:function(t){var r,e,n,o,i,a,c,f,s=this.entries,l=T(t);if(l)for(e=(r=M(t,l)).next;!(n=u(e,r)).done;){if(o=M(E(n.value)),(a=u(i=o.next,o)).done||(c=u(i,o)).done||!u(i,o).done)throw new J("Expected sequence with length 2");X(s,{key:I(a.value),value:I(c.value)})}else for(f in t)w(t,f)&&X(s,{key:f,value:I(t[f])})},parseQuery:function(t){var r,e,n,o,i;if(t)for(r=this.entries,e=rt(t,"&"),n=0;n<e.length;)(o=e[n++]).length&&(i=rt(o,"="),X(r,{key:ot(Z(i)),value:ot(Y(i,"="))}))},serialize:function(){for(var t,r=this.entries,e=[],n=0;n<r.length;)t=r[n++],X(e,ft(t.key)+"="+ft(t.value));return Y(e,"&")},update:function(){this.entries.length=0,this.parseQuery(this.url.query)},updateURL:function(){this.url&&this.url.update()}},ht=function URLSearchParams(){var r;m(this,pt),r=_(this,new lt(arguments.length>0?arguments[0]:t)),f||(this.size=r.entries.length)},g(pt=ht.prototype,{append:function append(t,r){var e=L(this);P(arguments.length,2),X(e.entries,{key:I(t),value:I(r)}),f||this.size++,e.updateURL()},"delete":function(r){for(var e,n=L(this),o=P(arguments.length,1),i=n.entries,a=I(r),u=o<2?t:arguments[1],c=u===t?u:I(u),s=0;s<i.length;)(e=i[s]).key!==a||c!==t&&e.value!==c?s++:tt(i,s,1);f||(this.size=i.length),n.updateURL()},get:function get(t){var r,e,n=L(this).entries;for(P(arguments.length,1),r=I(t),e=0;e<n.length;e++)if(n[e].key===r)return n[e].value;return null},getAll:function getAll(t){var r,e,n,o=L(this).entries;for(P(arguments.length,1),r=I(t),e=[],n=0;n<o.length;n++)o[n].key===r&&X(e,o[n].value);return e},has:function has(r){for(var e,n=L(this).entries,o=P(arguments.length,1),i=I(r),a=o<2?t:arguments[1],u=a===t?a:I(a),c=0;c<n.length;)if((e=n[c++]).key===i&&(u===t||e.value===u))return!0;return!1},set:function set(t,r){var e,n,o,i,a,u,c=L(this);for(P(arguments.length,2),e=c.entries,n=!1,o=I(t),i=I(r),a=0;a<e.length;a++)(u=e[a]).key===o&&(n?tt(e,a--,1):(n=!0,u.value=i));n||X(e,{key:o,value:i}),f||(this.size=e.length),c.updateURL()},sort:function sort(){var t=L(this);C(t.entries,function(t,r){return t.key>r.key?1:-1}),t.updateURL()},forEach:function forEach(r){for(var e,n=L(this).entries,o=x(r,arguments.length>1?arguments[1]:t),i=0;i<n.length;)o((e=n[i++]).value,e.key,this)},keys:function keys(){return new st(this,"keys")},values:function values(){return new st(this,"values")},entries:function entries(){return new st(this,"entries")}},{enumerable:!0}),h(pt,N,pt.entries,{name:"entries"}),h(pt,"toString",function toString(){return L(this).serialize()},{enumerable:!0}),f&&p(pt,"size",{get:function size(){return L(this).entries.length},configurable:!0,enumerable:!0}),v(ht,D),o({global:!0,constructor:!0,forced:!s},{URLSearchParams:ht}),!s&&b(K)&&(gt=c(q.has),vt=c(q.set),dt=function(t){var r,e;return A(t)&&S(r=t.body)===D?(e=t.headers?new K(t.headers):new K,gt(e,"content-type")||vt(e,"content-type","application/x-www-form-urlencoded;charset=UTF-8"),O(t,{body:R(0,I(r)),headers:R(0,e)})):t},b(V)&&o({global:!0,enumerable:!0,dontCallGetSet:!0,forced:!0},{fetch:function fetch(t){return V(t,arguments.length>1?dt(arguments[1]):{})}}),b(H)&&(yt=function Request(t){return m(this,G),new H(t,arguments.length>1?dt(arguments[1]):{})},G.constructor=yt,yt.prototype=G,o({global:!0,constructor:!0,dontCallGetSet:!0,forced:!0},{Request:yt}))),r.exports={URLSearchParams:ht,getState:L}},function(r,e,n){var o=n(3),i=n(23),a=n(7),u=n(397),c=n(68),f=n(801),s=i("URL"),l=f&&a(function(){s.canParse()}),h=a(function(){return 1!==s.canParse.length});o({target:"URL",stat:!0,forced:!l||h},{canParse:function canParse(r){var e=u(arguments.length,1),n=c(r),o=e<2||arguments[1]===t?t:c(arguments[1]);try{return!!new s(n,o)}catch(i){return!1}}})},function(r,e,n){var o=n(3),i=n(23),a=n(397),u=n(68),c=n(801),f=i("URL");o({target:"URL",stat:!0,forced:!c},{parse:function parse(r){var e=a(arguments.length,1),n=u(r),o=e<2||arguments[1]===t?t:u(arguments[1]);try{return new f(n,o)}catch(i){return null}}})},function(t,r,e){var n=e(3),o=e(8),i=e(206)("URL","toString");n({target:"URL",proto:!0,enumerable:!0},{toJSON:function toJSON(){return o(i,this)}})},function(t,r,e){e(804)},function(r,e,n){var o=n(47),i=n(14),a=n(68),u=n(397),c=URLSearchParams,f=c.prototype,s=i(f.append),l=i(f["delete"]),h=i(f.forEach),p=i([].push),g=new c("a=1&a=2&b=3");g["delete"]("a",1),g["delete"]("b",t),g+""!="a=2"&&o(f,"delete",function(r){var e,n,o,i,c,f,g=arguments.length,v=g<2?t:arguments[1];if(g&&v===t)return l(this,r);for(e=[],h(this,function(t,r){p(e,{key:r,value:t})}),u(g,1),n=a(r),o=a(v),i=0,c=e.length;i<c;)l(this,(f=e[i]).key),i++;for(i=0;i<c;)(f=e[i++]).key===n&&f.value===o||s(this,f.key,f.value)},{enumerable:!0,unsafe:!0})},function(r,e,n){var o=n(47),i=n(14),a=n(68),u=n(397),c=URLSearchParams,f=c.prototype,s=i(f.getAll),l=i(f.has),h=new c("a=1");!h.has("a",2)&&h.has("a",t)||o(f,"has",function has(r){var e,n,o,i=arguments.length,c=i<2?t:arguments[1];if(i&&c===t)return l(this,r);for(e=s(this,r),u(i,1),n=a(c),o=0;o<e.length;)if(e[o++]===n)return!0;return!1},{enumerable:!0,unsafe:!0})},function(t,r,e){var n=e(6),o=e(14),i=e(77),a=URLSearchParams.prototype,u=o(a.forEach);n&&!("size"in a)&&i(a,"size",{get:function size(){var t=0;return u(this,function(){t++}),t},configurable:!0,enumerable:!0})}],e={},(n=function(t){if(e[t])return e[t].exports;var o=e[t]={i:t,l:!1,exports:{}};return r[t].call(o.exports,o,o.exports,n),o.l=!0,o.exports}).m=r,n.c=e,n.d=function(t,r,e){n.o(t,r)||Object.defineProperty(t,r,{enumerable:!0,get:e})},n.r=function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},n.t=function(t,r){var e,o;if(1&r&&(t=n(t)),8&r)return t;if(4&r&&"object"==typeof t&&t&&t.__esModule)return t;if(e=Object.create(null),n.r(e),Object.defineProperty(e,"default",{enumerable:!0,value:t}),2&r&&"string"!=typeof t)for(o in t)n.d(e,o,(function(r){return t[r]}).bind(null,o));return e},n.n=function(t){var r=t&&t.__esModule?function getDefault(){return t["default"]}:function getModuleExports(){return t};return n.d(r,"a",r),r},n.o=function(t,r){return{}.hasOwnProperty.call(t,r)},n.p="",n(n.s=0)}();
//# sourceMappingURL=minified.js.map
;// ==UserScript==
// @name         Better xCloud
// @namespace    https://github.com/redphx
// @version      6.7.2-beta
// @description  Improve Xbox Cloud Gaming (xCloud) experience
// @author       redphx
// @license      MIT
// @match        https://www.xbox.com/*/play*
// @match        https://www.xbox.com/*/auth/msa?*loggedIn*
// @exclude      https://www.xbox.com/*/xbox-game-pass/play-day-one
// @run-at       document-start
// @grant        none
// @updateURL    https://raw.githubusercontent.com/redphx/better-xcloud/typescript/dist/better-xcloud.meta.js
// @downloadURL  https://github.com/redphx/better-xcloud/releases/latest/download/better-xcloud.user.js
// ==/UserScript==
"use strict";

var _BxLogger, _BxEventBus, _Translations, _Toast, _LocalDb, _KeyboardShortcutsTable, _MkbMappingPresetsTable, _ControllerCustomizationsTable, _ControllerShortcutsTable, _StreamStatsCollector, _StreamStats, _PointerClient, _MkbPopup, _SettingElement, _SettingsManager, _NavigationDialogManager, _TouchController, _PatcherCache, _FullscreenText, _ControllerShortcutsManagerDialog, _ControllerCustomizationsManagerDialog, _KeyBindingDialog, _MkbMappingManagerDialog, _KeyboardShortcutsManagerDialog, _SettingsDialog, _ScreenshotManager, _TrueAchievements, _LocalCoOpManager, _HeaderSection, _RemotePlayDialog, _GuideMenu, _StreamBadges, _StreamPlayerManager, _XcloudApi, _KeyboardShortcutHandler;
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _regeneratorKeys(e) { var n = Object(e), r = []; for (var t in n) r.unshift(t); return function e() { for (; r.length;) if ((t = r.pop()) in n) return e.value = t, e.done = !1, e; return e.done = !0, e; }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _wrapRegExp() { _wrapRegExp = function _wrapRegExp(e, r) { return new BabelRegExp(e, void 0, r); }; var t = RegExp.prototype, p = new WeakMap(); function BabelRegExp(r, t, o) { var n = RegExp(r, t); return p.set(n, o || p.get(r)), _setPrototypeOf(n, BabelRegExp.prototype); } function buildGroups(e, r) { var t = p.get(r); return Object.keys(t).reduce(function (r, p) { var o = t[p]; if ("number" == typeof o) r[p] = e[o];else { for (var n = 0; void 0 === e[o[n]] && n + 1 < o.length;) n++; r[p] = e[o[n]]; } return r; }, Object.create(null)); } return _inherits(BabelRegExp, RegExp), BabelRegExp.prototype.exec = function (e) { var r = t.exec.call(this, e); if (r) { r.groups = buildGroups(r, this); var p = r.indices; p && (p.groups = buildGroups(p, this)); } return r; }, BabelRegExp.prototype[Symbol.replace] = function (e, r) { if ("string" == typeof r) { var o = p.get(this); return t[Symbol.replace].call(this, e, r.replace(/\$<([^>]+)(>|$)/g, function (e, r, t) { if ("" === t) return e; var p = o[r]; return Array.isArray(p) ? "$" + p.join("$") : "number" == typeof p ? "$" + p : ""; })); } if ("function" == typeof r) { var n = this; return t[Symbol.replace].call(this, e, function () { var e = arguments; return "object" != _typeof(e[e.length - 1]) && (e = [].slice.call(e)).push(buildGroups(e, n)), r.apply(this, e); }); } return t[Symbol.replace].call(this, e, r); }, _wrapRegExp.apply(this, arguments); }
function _inherits(t, r) { if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(r && r.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), r && _setPrototypeOf(t, r); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { i = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n.return || _n.return(); } finally { if (a) throw u; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _assertClassBrand(e, t, n) { if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n; throw new TypeError("Private element is not present on this object"); }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
class BxLogger {
  static log(color, tag) {
    for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
      args[_key - 2] = arguments[_key];
    }
    console.log("%c[BxC]", `color:${color};font-weight:bold;`, tag, "//", ...args);
  }
}
_BxLogger = BxLogger;
_defineProperty(BxLogger, "info", function (tag) {
  for (var _len6 = arguments.length, args = new Array(_len6 > 1 ? _len6 - 1 : 0), _key6 = 1; _key6 < _len6; _key6++) {
    args[_key6 - 1] = arguments[_key6];
  }
  return BX_FLAGS.Debug && _BxLogger.log("#008746", tag, ...args);
});
_defineProperty(BxLogger, "warning", function (tag) {
  for (var _len7 = arguments.length, args = new Array(_len7 > 1 ? _len7 - 1 : 0), _key7 = 1; _key7 < _len7; _key7++) {
    args[_key7 - 1] = arguments[_key7];
  }
  return BX_FLAGS.Debug && _BxLogger.log("#c1a404", tag, ...args);
});
_defineProperty(BxLogger, "error", function (tag) {
  for (var _len8 = arguments.length, args = new Array(_len8 > 1 ? _len8 - 1 : 0), _key8 = 1; _key8 < _len8; _key8++) {
    args[_key8 - 1] = arguments[_key8];
  }
  return _BxLogger.log("#c10404", tag, ...args);
});
window.BxLogger = BxLogger;
/* ADDITIONAL CODE */
var DEFAULT_FLAGS = {
    Debug: !1,
    CheckForUpdate: !0,
    EnableXcloudLogging: !1,
    SafariWorkaround: !0,
    EnableWebGPURenderer: !1,
    ForceNativeMkbTitles: [],
    FeatureGates: null,
    DeviceInfo: {
      deviceType: "unknown"
    }
  },
  BX_FLAGS = Object.assign(DEFAULT_FLAGS, window.BX_FLAGS || {});
try {
  delete window.BX_FLAGS;
} catch (e) {}
if (!BX_FLAGS.DeviceInfo.userAgent) BX_FLAGS.DeviceInfo.userAgent = window.navigator.userAgent;
BxLogger.info("BxFlags", BX_FLAGS);
var NATIVE_FETCH = window.fetch;
var ALL_PREFS = {
  global: ["audio.mic.onPlaying", "audio.volume.booster.enabled", "block.features", "block.tracking", "gameBar.position", "game.fortnite.forceConsole", "loadingScreen.gameArt.show", "loadingScreen.rocket", "loadingScreen.waitTime.show", "mkb.enabled", "mkb.cursor.hideIdle", "nativeMkb.forcedGames", "nativeMkb.mode", "xhome.video.resolution", "xhome.ipv6.prefer", "screenshot.applyFilters", "server.bypassRestriction", "server.ipv6.prefer", "server.region", "stream.video.codecProfile", "stream.video.combineAudio", "stream.video.maxBitrate", "stream.locale", "stream.video.resolution", "touchController.autoOff", "touchController.opacity.default", "touchController.mode", "touchController.style.custom", "touchController.style.standard", "ui.controllerFriendly", "ui.controllerStatus.show", "ui.feedbackDialog.disabled", "ui.gameCard.waitTime.show", "ui.hideSections", "ui.systemMenu.hideHandle", "ui.imageQuality", "ui.layout", "ui.reduceAnimations", "ui.hideScrollbar", "ui.streamMenu.simplify", "ui.splashVideo.skip", "ui.theme", "version.current", "version.lastCheck", "version.latest", "bx.locale", "userAgent.profile"],
  stream: ["audio.volume", "controller.pollingRate", "controller.settings", "deviceVibration.intensity", "deviceVibration.mode", "keyboardShortcuts.preset.inGameId", "localCoOp.enabled", "mkb.p1.preset.mappingId", "mkb.p1.slot", "mkb.p2.preset.mappingId", "mkb.p2.slot", "nativeMkb.scroll.sensitivityX", "nativeMkb.scroll.sensitivityY", "stats.colors", "stats.items", "stats.opacity.all", "stats.opacity.background", "stats.position", "stats.quickGlance.enabled", "stats.showWhenPlaying", "stats.textSize", "video.brightness", "video.contrast", "video.maxFps", "video.player.type", "video.position", "video.player.powerPreference", "video.processing", "video.processing.mode", "video.ratio", "video.saturation", "video.processing.sharpness"]
};
var SMART_TV_UNIQUE_ID = "FC4A1DA2-711C-4E9C-BC7F-047AF8A672EA",
  CHROMIUM_VERSION = "125.0.0.0";
if (!!window.chrome || window.navigator.userAgent.includes("Chrome")) {
  var match = window.navigator.userAgent.match(/\s(?:Chrome|Edg)\/([\d\.]+)/);
  if (match) CHROMIUM_VERSION = match[1];
}
class UserAgent {
  static init() {
    if (_config._ = JSON.parse(window.localStorage.getItem(UserAgent.STORAGE_KEY) || "{}"), !_config._.profile) _config._.profile = BX_FLAGS.DeviceInfo.deviceType === "android-tv" || BX_FLAGS.DeviceInfo.deviceType === "webos" ? "vr-oculus" : "default";
    if (!_config._.custom) _config._.custom = "";
    UserAgent.spoof();
  }
  static updateStorage(profile, custom) {
    var config = _config._;
    if (config.profile = profile, profile === "custom" && typeof custom !== "undefined") config.custom = custom;
    window.localStorage.setItem(UserAgent.STORAGE_KEY, JSON.stringify(config));
  }
  static getDefault() {
    return window.navigator.orgUserAgent || window.navigator.userAgent;
  }
  static get(profile) {
    var defaultUserAgent = window.navigator.userAgent;
    switch (profile) {
      case "default":
        return defaultUserAgent;
      case "custom":
        return _config._.custom || defaultUserAgent;
      default:
        return _USER_AGENTS._[profile] || defaultUserAgent;
    }
  }
  static isSafari() {
    if (_assertClassBrand(UserAgent, this, _isSafari)._ !== null) return _assertClassBrand(UserAgent, this, _isSafari)._;
    var userAgent = UserAgent.getDefault().toLowerCase(),
      result = userAgent.includes("safari") && !userAgent.includes("chrom");
    return _isSafari._ = _assertClassBrand(UserAgent, this, result), result;
  }
  static isSafariMobile() {
    if (_assertClassBrand(UserAgent, this, _isSafariMobile)._ !== null) return _assertClassBrand(UserAgent, this, _isSafariMobile)._;
    var userAgent = UserAgent.getDefault().toLowerCase(),
      result = this.isSafari() && userAgent.includes("mobile");
    return _isSafariMobile._ = _assertClassBrand(UserAgent, this, result), result;
  }
  static isMobile() {
    if (_assertClassBrand(UserAgent, this, _isMobile)._ !== null) return _assertClassBrand(UserAgent, this, _isMobile)._;
    var userAgent = UserAgent.getDefault().toLowerCase(),
      result = /iphone|ipad|android/.test(userAgent);
    return _isMobile._ = _assertClassBrand(UserAgent, this, result), result;
  }
  static spoof() {
    var profile = _config._.profile;
    if (profile === "default") return;
    var newUserAgent = UserAgent.get(profile);
    if ("userAgentData" in window.navigator) window.navigator.orgUserAgentData = window.navigator.userAgentData, Object.defineProperty(window.navigator, "userAgentData", {});
    window.navigator.orgUserAgent = window.navigator.userAgent, Object.defineProperty(window.navigator, "userAgent", {
      value: newUserAgent
    });
  }
}
_defineProperty(UserAgent, "STORAGE_KEY", "BetterXcloud.UserAgent");
var _config = {
  _: void 0
};
var _isMobile = {
  _: null
};
var _isSafari = {
  _: null
};
var _isSafariMobile = {
  _: null
};
var _USER_AGENTS = {
  _: {
    "windows-edge": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROMIUM_VERSION} Safari/537.36 Edg/${CHROMIUM_VERSION}`,
    "macos-safari": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5.2 Safari/605.1.1",
    "smarttv-generic": `${window.navigator.userAgent} Smart-TV`,
    "smarttv-tizen": `Mozilla/5.0 (SMART-TV; LINUX; Tizen 7.0) AppleWebKit/537.36 (KHTML, like Gecko) ${CHROMIUM_VERSION}/7.0 TV Safari/537.36 ${SMART_TV_UNIQUE_ID}`,
    "vr-oculus": window.navigator.userAgent + " OculusBrowser VR"
  }
};
var SCRIPT_VERSION = "6.7.2-beta",
  SCRIPT_VARIANT = "full",
  AppInterface = window.AppInterface;
UserAgent.init();
var userAgent = window.navigator.userAgent.toLowerCase(),
  isTv = userAgent.includes("smart-tv") || userAgent.includes("smarttv") || /\baft.*\b/.test(userAgent),
  isVr = window.navigator.userAgent.includes("VR") && window.navigator.userAgent.includes("OculusBrowser"),
  browserHasTouchSupport = "ontouchstart" in window || navigator.maxTouchPoints > 0,
  userAgentHasTouchSupport = !isTv && !isVr && browserHasTouchSupport,
  STATES = {
    supportedRegion: !0,
    serverRegions: {},
    selectedRegion: {},
    gsToken: "",
    isSignedIn: !1,
    isPlaying: !1,
    browser: {
      capabilities: {
        touch: browserHasTouchSupport,
        batteryApi: "getBattery" in window.navigator,
        deviceVibration: !!window.navigator.vibrate,
        mkb: AppInterface || !UserAgent.getDefault().toLowerCase().match(/(android|iphone|ipad)/),
        emulatedNativeMkb: !!AppInterface
      }
    },
    userAgent: {
      isTv,
      capabilities: {
        touch: userAgentHasTouchSupport,
        mkb: AppInterface || !userAgent.match(/(android|iphone|ipad)/)
      }
    },
    currentStream: {},
    remotePlay: {},
    pointerServerPort: 9269
  };
function deepClone(obj) {
  if (!obj) return {};
  if ("structuredClone" in window) return structuredClone(obj);
  return JSON.parse(JSON.stringify(obj));
}
var BxEvent;
(BxEvent => {
  BxEvent.POPSTATE = "bx-popstate", BxEvent.STREAM_SESSION_READY = "bx-stream-session-ready", BxEvent.CUSTOM_TOUCH_LAYOUTS_LOADED = "bx-custom-touch-layouts-loaded", BxEvent.TOUCH_LAYOUT_MANAGER_READY = "bx-touch-layout-manager-ready", BxEvent.REMOTE_PLAY_READY = "bx-remote-play-ready", BxEvent.REMOTE_PLAY_FAILED = "bx-remote-play-failed", BxEvent.CAPTURE_SCREENSHOT = "bx-capture-screenshot", BxEvent.POINTER_LOCK_REQUESTED = "bx-pointer-lock-requested", BxEvent.POINTER_LOCK_EXITED = "bx-pointer-lock-exited", BxEvent.NAVIGATION_FOCUS_CHANGED = "bx-nav-focus-changed", BxEvent.XCLOUD_GUIDE_MENU_SHOWN = "bx-xcloud-guide-menu-shown", BxEvent.XCLOUD_POLLING_MODE_CHANGED = "bx-xcloud-polling-mode-changed", BxEvent.XCLOUD_RENDERING_COMPONENT = "bx-xcloud-rendering-component", BxEvent.XCLOUD_ROUTER_HISTORY_READY = "bx-xcloud-router-history-ready";
  function dispatch(target, eventName, data) {
    if (!target) return;
    if (!eventName) {
      alert("BxEvent.dispatch(): eventName is null");
      return;
    }
    var event = new Event(eventName);
    if (data) for (var key in data) event[key] = data[key];
    target.dispatchEvent(event), AppInterface && AppInterface.onEvent(eventName), BX_FLAGS.Debug && BxLogger.warning("BxEvent", "dispatch", target, eventName, data);
  }
  BxEvent.dispatch = dispatch;
})(BxEvent || (BxEvent = {}));
window.BxEvent = BxEvent;
var GamepadKeyName = {
  0: ["A", "â‡“"],
  1: ["B", "â‡’"],
  2: ["X", "â‡"],
  3: ["Y", "â‡‘"],
  4: ["LB", "â†˜"],
  5: ["RB", "â†™"],
  6: ["LT", "â†–"],
  7: ["RT", "â†—"],
  8: ["Select", "â‡º"],
  9: ["Start", "â‡»"],
  16: ["Home", "î€"],
  12: ["D-Pad Up", "â‰»"],
  13: ["D-Pad Down", "â‰½"],
  14: ["D-Pad Left", "â‰º"],
  15: ["D-Pad Right", "â‰¼"],
  10: ["L3", "â†º"],
  100: ["Left Stick Up", "â†¾"],
  101: ["Left Stick Down", "â‡‚"],
  102: ["Left Stick Left", "â†¼"],
  103: ["Left Stick Right", "â‡€"],
  104: ["Left Stick", "â‡±"],
  11: ["R3", "â†»"],
  200: ["Right Stick Up", "â†¿"],
  201: ["Right Stick Down", "â‡ƒ"],
  202: ["Right Stick Left", "â†½"],
  203: ["Right Stick Right", "â‡"],
  204: ["Right Stick", "â‡²"],
  17: ["Screenshot", "â‡§"]
};
class BxEventBus {
  constructor(group, appJsInterfaces) {
    _defineProperty(this, "listeners", new Map());
    _defineProperty(this, "group", void 0);
    _defineProperty(this, "appJsInterfaces", void 0);
    this.group = group, this.appJsInterfaces = appJsInterfaces;
  }
  on(event, callback) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(callback), BX_FLAGS.Debug && BxLogger.warning("EventBus", "on", event, callback);
  }
  once(event, callback) {
    var _this = this;
    var _wrapper = function wrapper() {
      callback(...arguments), _this.off(event, _wrapper);
    };
    this.on(event, _wrapper);
  }
  off(event, callback) {
    if (BX_FLAGS.Debug && BxLogger.warning("EventBus", "off", event, callback), !callback) {
      this.listeners.delete(event);
      return;
    }
    var callbacks = this.listeners.get(event);
    if (!callbacks) return;
    if (callbacks.delete(callback), callbacks.size === 0) this.listeners.delete(event);
  }
  offAll() {
    this.listeners.clear();
  }
  emit(event, payload) {
    var callbacks = this.listeners.get(event) || [];
    var _iterator = _createForOfIteratorHelper(callbacks),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var callback = _step.value;
        callback(payload);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (AppInterface) try {
      if (event in this.appJsInterfaces) {
        var method = this.appJsInterfaces[event];
        if (method && method in AppInterface) AppInterface[method]();
      } else AppInterface.onEventBus(this.group + "." + event);
    } catch (e) {
      console.log(e);
    }
    BX_FLAGS.Debug && BxLogger.warning("EventBus", "emit", `${this.group}.${event}`, payload);
  }
}
_BxEventBus = BxEventBus;
_defineProperty(BxEventBus, "Script", new _BxEventBus("script", {
  "dialog.shown": "onDialogShown",
  "dialog.dismissed": "onDialogDismissed"
}));
_defineProperty(BxEventBus, "Stream", new _BxEventBus("stream", {
  "state.loading": "onStreamPlaying",
  "state.playing": "onStreamPlaying",
  "state.stopped": "onStreamStopped"
}));
window.BxEventBus = BxEventBus;
class GhPagesUtils {
  static fetchLatestCommit() {
    NATIVE_FETCH("https://api.github.com/repos/redphx/better-xcloud/branches/gh-pages", {
      method: "GET",
      headers: {
        Accept: "application/vnd.github.v3+json"
      }
    }).then(response => response.json()).then(data => {
      var latestCommitHash = data.commit.sha;
      window.localStorage.setItem("BetterXcloud.GhPages.CommitHash", latestCommitHash);
    }).catch(error => {
      BxLogger.error("GhPagesUtils", "Error fetching the latest commit:", error);
    });
  }
  static getUrl(path) {
    if (path[0] === "/") alert('`path` must not starts with "/"');
    var prefix = "https://raw.githubusercontent.com/redphx/better-xcloud",
      latestCommitHash = window.localStorage.getItem("BetterXcloud.GhPages.CommitHash");
    if (latestCommitHash) return `${prefix}/${latestCommitHash}/${path}`;else return `${prefix}/refs/heads/gh-pages/${path}`;
  }
  static getNativeMkbCustomList() {
    var update = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    var key = "BetterXcloud.GhPages.ForceNativeMkb";
    update && NATIVE_FETCH(GhPagesUtils.getUrl("native-mkb/ids.json")).then(response => response.json()).then(json => {
      if (json.$schemaVersion === 1) window.localStorage.setItem(key, JSON.stringify(json)), BxEventBus.Script.emit("list.forcedNativeMkb.updated", {
        data: json
      });else window.localStorage.removeItem(key);
    });
    var info = JSON.parse(window.localStorage.getItem(key) || "{}");
    if (info.$schemaVersion !== 1) return window.localStorage.removeItem(key), {};
    return info.data;
  }
  static getTouchControlCustomList() {
    var key = "BetterXcloud.GhPages.CustomTouchLayouts";
    return NATIVE_FETCH(GhPagesUtils.getUrl("touch-layouts/ids.json")).then(response => response.json()).then(json => {
      if (Array.isArray(json)) window.localStorage.setItem(key, JSON.stringify(json));
    }), JSON.parse(window.localStorage.getItem(key) || "[]");
  }
  static getLocalCoOpList() {
    var key = "BetterXcloud.GhPages.LocalCoOp";
    NATIVE_FETCH(GhPagesUtils.getUrl("local-co-op/ids.json")).then(response => response.json()).then(json => {
      if (json.$schemaVersion === 1) {
        window.localStorage.setItem(key, JSON.stringify(json));
        var ids = new Set(Object.keys(json.data));
        BxEventBus.Script.emit("list.localCoOp.updated", {
          ids
        });
      } else window.localStorage.removeItem(key), BxEventBus.Script.emit("list.localCoOp.updated", {
        ids: new Set()
      });
    });
    var info = JSON.parse(window.localStorage.getItem(key) || "{}");
    if (info.$schemaVersion !== 1) return window.localStorage.removeItem(key), new Set();
    return new Set(Object.keys(info.data || {}));
  }
}
var SUPPORTED_LANGUAGES = {
    "en-US": "English (US)",
    "ca-CA": "CatalÃ ",
    "cs-CZ": "ÄeÅ¡tina",
    "da-DK": "dansk",
    "de-DE": "Deutsch",
    "en-ID": "Bahasa Indonesia",
    "es-ES": "espaÃ±ol (EspaÃ±a)",
    "fr-FR": "franÃ§ais",
    "it-IT": "italiano",
    "ja-JP": "æ—¥æœ¬èªž",
    "ko-KR": "í•œêµ­ì–´",
    "pl-PL": "polski",
    "pt-BR": "portuguÃªs (Brasil)",
    "ru-RU": "Ñ€ÑƒÑÑÐºÐ¸Ð¹",
    "th-TH": "à¸ à¸²à¸©à¸²à¹„à¸—à¸¢",
    "tr-TR": "TÃ¼rkÃ§e",
    "uk-UA": "ÑƒÐºÑ€Ð°Ñ—Ð½ÑÑŒÐºÐ°",
    "vi-VN": "Tiáº¿ng Viá»‡t",
    "zh-CN": "ä¸­æ–‡(ç®€ä½“)",
    "zh-TW": "ä¸­æ–‡(ç¹é«”)"
  },
  Texts = {
    achievements: "Achievements",
    activate: "Activate",
    activated: "Activated",
    active: "Active",
    advanced: "Advanced",
    "all-games": "All games",
    "always-off": "Always off",
    "always-on": "Always on",
    "amd-fidelity-cas": "AMD FidelityFX CAS",
    "app-settings": "App settings",
    apply: "Apply",
    "aspect-ratio": "Aspect ratio",
    "aspect-ratio-note": "Don't use with native touch games",
    audio: "Audio",
    auto: "Auto",
    availability: "Availability",
    "back-to-home": "Back to home",
    "back-to-home-confirm": "Do you want to go back to the home page (without disconnecting)?",
    "background-opacity": "Background opacity",
    battery: "Battery",
    "battery-saving": "Battery saving",
    "better-xcloud": "Better xCloud",
    "bitrate-audio-maximum": "Maximum audio bitrate",
    "bitrate-video-maximum": "Maximum video bitrate",
    bottom: "Bottom",
    "bottom-half": "Bottom half",
    "bottom-left": "Bottom-left",
    "bottom-right": "Bottom-right",
    brazil: "Brazil",
    brightness: "Brightness",
    "browser-unsupported-feature": "Your browser doesn't support this feature",
    "button-xbox": "Xbox button",
    "bypass-region-restriction": "Bypass region restriction",
    cancel: "Cancel",
    center: "Center",
    chat: "Chat",
    "clarity-boost": "Clarity boost",
    "clarity-boost-mode": "Clarity boost mode",
    "clarity-boost-warning": "These settings don't work when the Clarity Boost mode is ON",
    clear: "Clear",
    "clear-data": "Clear data",
    "clear-data-confirm": "Do you want to clear all Better xCloud settings and data?",
    "clear-data-success": "Data cleared! Refresh the page to apply the changes.",
    clock: "Clock",
    close: "Close",
    "close-app": "Close app",
    "combine-audio-video-streams": "Combine audio & video streams",
    "combine-audio-video-streams-summary": "May fix the laggy audio problem",
    "conditional-formatting": "Conditional formatting text color",
    "confirm-delete-preset": "Do you want to delete this preset?",
    "confirm-reload-stream": "Do you want to refresh the stream?",
    connected: "Connected",
    "console-connect": "Connect",
    "continent-asia": "Asia",
    "continent-australia": "Australia",
    "continent-europe": "Europe",
    "continent-north-america": "North America",
    "continent-south-america": "South America",
    contrast: "Contrast",
    controller: "Controller",
    "controller-customization": "Controller customization",
    "controller-customization-input-latency-note": "May slightly increase input latency",
    "controller-friendly-ui": "Controller-friendly UI",
    "controller-shortcuts": "Controller shortcuts",
    "controller-shortcuts-connect-note": "Connect a controller to use this feature",
    "controller-shortcuts-xbox-note": "Button to open the Guide menu",
    "controller-vibration": "Controller vibration",
    copy: "Copy",
    "create-shortcut": "Shortcut",
    custom: "Custom",
    "deadzone-counterweight": "Deadzone counterweight",
    decrease: "Decrease",
    default: "Default",
    "default-opacity": "Default opacity",
    "default-preset-note": "You can't modify default presets. Create a new one to customize it.",
    delete: "Delete",
    "detect-controller-button": "Detect controller button",
    device: "Device",
    "device-unsupported-touch": "Your device doesn't have touch support",
    "device-vibration": "Device vibration",
    "device-vibration-not-using-gamepad": "On when not using gamepad",
    disable: "Disable",
    "disable-features": "Disable features",
    "disable-home-context-menu": "Disable context menu in Home page",
    "disable-post-stream-feedback-dialog": "Disable post-stream feedback dialog",
    "disable-social-features": "Disable social features",
    "disable-xcloud-analytics": "Disable xCloud analytics",
    disabled: "Disabled",
    disconnected: "Disconnected",
    download: "Download",
    downloaded: "Downloaded",
    edit: "Edit",
    "enable-controller-shortcuts": "Enable controller shortcuts",
    "enable-local-co-op-support": "Enable local co-op support",
    "enable-local-co-op-support-note": "Only works with some games",
    "enable-mic-on-startup": "Enable microphone on game launch",
    "enable-mkb": "Emulate controller with Mouse & Keyboard",
    "enable-quick-glance-mode": 'Enable "Quick Glance" mode',
    "enable-remote-play-feature": 'Enable the "Remote Play" feature',
    "enable-volume-control": "Enable volume control feature",
    enabled: "Enabled",
    experimental: "Experimental",
    export: "Export",
    fast: "Fast",
    "force-native-mkb-games": "Force native Mouse & Keyboard for these games",
    "fortnite-allow-stw-mode": 'Allows playing "Save the World" mode on mobile',
    "fortnite-force-console-version": "Fortnite: force console version",
    "friends-followers": "Friends and followers",
    "game-bar": "Game Bar",
    "getting-consoles-list": "Getting the list of consoles...",
    guide: "Guide",
    help: "Help",
    hide: "Hide",
    "hide-idle-cursor": "Hide mouse cursor on idle",
    "hide-scrollbar": "Hide web page's scrollbar",
    "hide-sections": "Hide sections",
    "hide-system-menu-icon": "Hide System menu's icon",
    "hide-touch-controller": "Hide touch controller",
    "high-performance": "High performance",
    "highest-quality": "Highest quality",
    "highest-quality-note": "Your device may not be powerful enough to use these settings",
    "horizontal-scroll-sensitivity": "Horizontal scroll sensitivity",
    "horizontal-sensitivity": "Horizontal sensitivity",
    "how-to-fix": "How to fix",
    "how-to-improve-app-performance": "How to improve app's performance",
    ignore: "Ignore",
    "image-quality": "Website's image quality",
    import: "Import",
    "in-game-controller-customization": "In-game controller customization",
    "in-game-controller-shortcuts": "In-game controller shortcuts",
    "in-game-keyboard-shortcuts": "In-game keyboard shortcuts",
    "in-game-shortcuts": "In-game shortcuts",
    increase: "Increase",
    "install-android": "Better xCloud app for Android",
    invites: "Invites",
    japan: "Japan",
    jitter: "Jitter",
    "keyboard-key": "Keyboard key",
    "keyboard-shortcuts": "Keyboard shortcuts",
    korea: "Korea",
    language: "Language",
    large: "Large",
    layout: "Layout",
    "left-stick": "Left stick",
    "left-stick-deadzone": "Left stick deadzone",
    "left-trigger-range": "Left trigger range",
    "limit-fps": "Limit FPS",
    "load-failed-message": "Failed to run Better xCloud",
    "loading-screen": "Loading screen",
    "local-co-op": "Local co-op",
    "lowest-quality": "Lowest quality",
    manage: "Manage",
    "map-mouse-to": "Map mouse to",
    "may-not-work-properly": "May not work properly!",
    menu: "Menu",
    microphone: "Microphone",
    "mkb-adjust-ingame-settings": "You may also need to adjust the in-game sensitivity & deadzone settings",
    "mkb-click-to-activate": "Click to activate",
    "mkb-disclaimer": "This could be viewed as cheating when playing online",
    "modifiers-note": "To use more than one key, include Ctrl, Alt or Shift in your shortcut. Command key is not allowed.",
    "mouse-and-keyboard": "Mouse & Keyboard",
    "mouse-click": "Mouse click",
    "mouse-wheel": "Mouse wheel",
    muted: "Muted",
    name: "Name",
    "native-mkb": "Native Mouse & Keyboard",
    new: "New",
    "new-version-available": [e => `Version ${e.version} available`, e => `VersiÃ³ ${e.version} disponible`, e => `Verze ${e.version} dostupnÃ¡`,, e => `Version ${e.version} verfÃ¼gbar`, e => `Versi ${e.version} tersedia`, e => `VersiÃ³n ${e.version} disponible`, e => `Version ${e.version} disponible`, e => `Disponibile la versione ${e.version}`, e => `Ver ${e.version} ãŒåˆ©ç”¨å¯èƒ½ã§ã™`, e => `${e.version} ë²„ì „ ì‚¬ìš©ê°€ëŠ¥`, e => `DostÄ™pna jest nowa wersja ${e.version}`, e => `VersÃ£o ${e.version} disponÃ­vel`, e => `Ð’ÐµÑ€ÑÐ¸Ñ ${e.version} Ð´Ð¾ÑÑ‚ÑƒÐ¿Ð½Ð°`, e => `à¹€à¸§à¸­à¸£à¹Œà¸Šà¸±à¸™ ${e.version} à¸žà¸£à¹‰à¸­à¸¡à¹ƒà¸Šà¹‰à¸‡à¸²à¸™à¹à¸¥à¹‰à¸§`, e => `${e.version} sayÄ±lÄ± yeni sÃ¼rÃ¼m mevcut`, e => `Ð”Ð¾ÑÑ‚ÑƒÐ¿Ð½Ð° Ð²ÐµÑ€ÑÑ–Ñ ${e.version}`, e => `ÄÃ£ cÃ³ phiÃªn báº£n ${e.version}`, e => `ç‰ˆæœ¬ ${e.version} å¯ä¾›æ›´æ–°`, e => `å·²å¯æ›´æ–°ç‚º ${e.version} ç‰ˆ`],
    "no-consoles-found": "No consoles found",
    "no-controllers-connected": "No controllers connected",
    normal: "Normal",
    notifications: "Notifications",
    off: "Off",
    official: "Official",
    oled: "OLED",
    on: "On",
    "only-supports-some-games": "Only supports some games",
    opacity: "Opacity",
    other: "Other",
    performance: "Performance",
    playing: "Playing",
    playtime: "Playtime",
    poland: "Poland",
    "polling-rate": "Polling rate",
    position: "Position",
    "powered-off": "Powered off",
    "powered-on": "Powered on",
    "prefer-ipv6-server": "Prefer IPv6 server",
    "preferred-game-language": "Preferred game's language",
    preset: "Preset",
    press: "Press",
    "press-any-button": "Press any button...",
    "press-esc-to-cancel": "Press Esc to cancel",
    "press-key-to-toggle-mkb": [e => `Press ${e.key} to toggle this feature`, e => `Premeu ${e.key} per alternar aquesta funciÃ³`, e => `ZmÃ¡Äknete ${e.key} pro pÅ™epnutÃ­ tÃ©to funkce`, e => `Tryk pÃ¥ ${e.key} for at slÃ¥ denne funktion til`, e => `${e.key}: Funktion an-/ausschalten`, e => `Tekan ${e.key} untuk mengaktifkan fitur ini`, e => `Pulsa ${e.key} para alternar esta funciÃ³n`, e => `Appuyez sur ${e.key} pour activer cette fonctionnalitÃ©`, e => `Premi ${e.key} per attivare questa funzionalitÃ `, e => `${e.key} ã§ã“ã®æ©Ÿèƒ½ã‚’åˆ‡æ›¿`, e => `${e.key} í‚¤ë¥¼ ëˆŒëŸ¬ ì´ ê¸°ëŠ¥ì„ ì¼œê³  ë„ì„¸ìš”`, e => `NaciÅ›nij ${e.key} aby przeÅ‚Ä…czyÄ‡ tÄ™ funkcjÄ™`, e => `Pressione ${e.key} para alternar este recurso`, e => `ÐÐ°Ð¶Ð¼Ð¸Ñ‚Ðµ ${e.key} Ð´Ð»Ñ Ð¿ÐµÑ€ÐµÐºÐ»ÑŽÑ‡ÐµÐ½Ð¸Ñ ÑÑ‚Ð¾Ð¹ Ñ„ÑƒÐ½ÐºÑ†Ð¸Ð¸`, e => `à¸à¸” ${e.key} à¹€à¸žà¸·à¹ˆà¸­à¸ªà¸¥à¸±à¸šà¸„à¸¸à¸“à¸ªà¸¡à¸šà¸±à¸•à¸´à¸™à¸µà¹‰`, e => `EtkinleÅŸtirmek iÃ§in ${e.key} tuÅŸuna basÄ±n`, e => `ÐÐ°Ñ‚Ð¸ÑÐ½Ñ–Ñ‚ÑŒ ${e.key} Ñ‰Ð¾Ð± Ð¿ÐµÑ€ÐµÐ¼ÐºÐ½ÑƒÑ‚Ð¸ Ñ†ÑŽ Ñ„ÑƒÐ½ÐºÑ†Ñ–ÑŽ`, e => `Nháº¥n ${e.key} Ä‘á»ƒ báº­t/táº¯t tÃ­nh nÄƒng nÃ y`, e => `æŒ‰ä¸‹ ${e.key} æ¥åˆ‡æ¢æ­¤åŠŸèƒ½`, e => `æŒ‰ä¸‹ ${e.key} ä¾†å•Ÿç”¨æ­¤åŠŸèƒ½`],
    "press-to-bind": "Press a key or do a mouse click to bind...",
    "prompt-preset-name": "Preset's name:",
    quality: "Quality",
    recommended: "Recommended",
    "recommended-settings-for-device": [e => `Recommended settings for ${e.device}`, e => `ConfiguraciÃ³ recomanada per a ${e.device}`,,, e => `Empfohlene Einstellungen fÃ¼r ${e.device}`, e => `Rekomendasi pengaturan untuk ${e.device}`, e => `Ajustes recomendados para ${e.device}`, e => `ParamÃ¨tres recommandÃ©s pour ${e.device}`, e => `Configurazioni consigliate per ${e.device}`, e => `${e.device} ã®æŽ¨å¥¨è¨­å®š`, e => `ë‹¤ìŒ ê¸°ê¸°ì—ì„œ ê¶Œìž¥ë˜ëŠ” ì„¤ì •: ${e.device}`, e => `Zalecane ustawienia dla ${e.device}`, e => `ConfiguraÃ§Ãµes recomendadas para ${e.device}`, e => `Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´ÑƒÐµÐ¼Ñ‹Ðµ Ð½Ð°ÑÑ‚Ñ€Ð¾Ð¹ÐºÐ¸ Ð´Ð»Ñ ${e.device}`, e => `à¸à¸²à¸£à¸•à¸±à¹‰à¸‡à¸„à¹ˆà¸²à¸—à¸µà¹ˆà¹à¸™à¸°à¸™à¸³à¸ªà¸³à¸«à¸£à¸±à¸š ${e.device}`, e => `${e.device} iÃ§in Ã¶nerilen ayarlar`, e => `Ð ÐµÐºÐ¾Ð¼ÐµÐ½Ð´Ð¾Ð²Ð°Ð½Ñ– Ð½Ð°Ð»Ð°ÑˆÑ‚ÑƒÐ²Ð°Ð½Ð½Ñ Ð´Ð»Ñ ${e.device}`, e => `Cáº¥u hÃ¬nh Ä‘Æ°á»£c Ä‘á» xuáº¥t cho ${e.device}`, e => `${e.device} çš„æŽ¨èè®¾ç½®`, e => `${e.device} æŽ¨è–¦çš„è¨­å®š`],
    "reduce-animations": "Reduce UI animations",
    region: "Region",
    "reload-page": "Reload page",
    "remote-play": "Remote Play",
    rename: "Rename",
    renderer: "Renderer",
    "renderer-configuration": "Renderer configuration",
    "reset-highlighted-setting": "Reset highlighted setting",
    "right-click-to-unbind": "Right-click on a key to unbind it",
    "right-stick": "Right stick",
    "right-stick-deadzone": "Right stick deadzone",
    "right-trigger-range": "Right trigger range",
    "rocket-always-hide": "Always hide",
    "rocket-always-show": "Always show",
    "rocket-animation": "Rocket animation",
    "rocket-hide-queue": "Hide when queuing",
    saturation: "Saturation",
    save: "Save",
    screen: "Screen",
    "screenshot-apply-filters": "Apply video filters to screenshots",
    "section-all-games": "All games",
    "section-genres": "Genres",
    "section-leaving-soon": "Leaving soon",
    "section-most-popular": "Most popular",
    "section-native-mkb": "Play with mouse & keyboard",
    "section-news": "News",
    "section-play-with-friends": "Play with friends",
    "section-recently-added": "Recently added",
    "section-touch": "Play with touch",
    "separate-touch-controller": "Separate Touch controller & Controller #1",
    "separate-touch-controller-note": "Touch controller is Player 1, Controller #1 is Player 2",
    server: "Server",
    "server-list-error": "Can't get the server list",
    "server-locations": "Server locations",
    settings: "Settings",
    "settings-for": "Settings for",
    "settings-reload": "Reload page to reflect changes",
    "settings-reload-note": "Settings in this tab only go into effect on the next page load",
    "settings-reloading": "Reloading...",
    sharpness: "Sharpness",
    "shortcut-keys": "Shortcut keys",
    show: "Show",
    "show-controller-connection-status": "Show controller connection status",
    "show-game-art": "Show game art",
    "show-hide": "Show/hide",
    "show-stats-on-startup": "Show stats when starting the game",
    "show-touch-controller": "Show touch controller",
    "show-wait-time": "Show the estimated wait time",
    "show-wait-time-in-game-card": "Show wait time in game card",
    "simplify-stream-menu": "Simplify Stream's menu",
    "skip-splash-video": "Skip Xbox splash video",
    slow: "Slow",
    small: "Small",
    "smart-tv": "Smart TV",
    sound: "Sound",
    standard: "Standard",
    standby: "Standby",
    "stat-bitrate": "Bitrate",
    "stat-decode-time": "Decode time",
    "stat-fps": "FPS",
    "stat-frames-lost": "Frames lost",
    "stat-packets-lost": "Packets lost",
    "stat-ping": "Ping",
    stats: "Stats",
    "stick-decay-minimum": "Stick decay minimum",
    "stick-decay-strength": "Stick decay strength",
    stream: "Stream",
    "stream-settings": "Stream settings",
    "stream-stats": "Stream stats",
    "stream-your-own-game": "Stream your own game",
    stretch: "Stretch",
    "suggest-settings": "Suggest settings",
    "suggest-settings-link": "Suggest recommended settings for this device",
    "support-better-xcloud": "Support Better xCloud",
    "swap-buttons": "Swap buttons",
    "take-screenshot": "Take screenshot",
    "target-resolution": "Target resolution",
    "tc-all-white": "All white",
    "tc-auto-off": "Off when controller found",
    "tc-custom-layout-style": "Custom layout's button style",
    "tc-muted-colors": "Muted colors",
    "tc-standard-layout-style": "Standard layout's button style",
    "test-controller": "Test controller",
    "text-size": "Text size",
    theme: "Theme",
    toggle: "Toggle",
    top: "Top",
    "top-center": "Top-center",
    "top-half": "Top half",
    "top-left": "Top-left",
    "top-right": "Top-right",
    "touch-control-layout": "Touch control layout",
    "touch-control-layout-by": [e => `Touch control layout by ${e.name}`, e => `Format del control tÃ ctil per ${e.name}`, e => `RozloÅ¾enÃ­ dotykovÃ©ho ovlÃ¡dÃ¡nÃ­ ${e.name}`, e => `Touch-kontrol layout af ${e.name}`, e => `Touch-Steuerungslayout von ${e.name}`, e => `Tata letak Sentuhan layar oleh ${e.name}`, e => `DisposiciÃ³n del control tÃ¡ctil por ${e.nombre}`, e => `Disposition du contrÃ´leur tactile par ${e.name}`, e => `Configurazione dei comandi su schermo creata da ${e.name}`, e => `ã‚¿ãƒƒãƒæ“ä½œãƒ¬ã‚¤ã‚¢ã‚¦ãƒˆä½œæˆè€…: ${e.name}`, e => `${e.name} ì œìž‘, í„°ì¹˜ ì»¨íŠ¸ë¡¤ ë ˆì´ì•„ì›ƒ`, e => `UkÅ‚ad sterowania dotykowego stworzony przez ${e.name}`, e => `DisposiÃ§Ã£o de controle por toque feito por ${e.name}`, e => `Ð¡ÐµÐ½ÑÐ¾Ñ€Ð½Ð°Ñ Ñ€Ð°ÑÐºÐ»Ð°Ð´ÐºÐ° Ð¿Ð¾ ${e.name}`, e => `à¸£à¸¹à¸›à¹à¸šà¸šà¸à¸²à¸£à¸„à¸§à¸šà¸„à¸¸à¸¡à¹à¸šà¸šà¸ªà¸±à¸¡à¸œà¸±à¸ªà¹‚à¸”à¸¢ ${e.name}`, e => `${e.name} kiÅŸisinin dokunmatik kontrolcÃ¼ tuÅŸ ÅŸemasÄ±`, e => `Ð Ð¾Ð·Ñ‚Ð°ÑˆÑƒÐ²Ð°Ð½Ð½Ñ ÑÐµÐ½ÑÐ¾Ñ€Ð½Ð¾Ð³Ð¾ ÐºÐµÑ€ÑƒÐ²Ð°Ð½Ð½Ñ Ð²Ñ–Ð´ ${e.name}`, e => `Bá»‘ cá»¥c Ä‘iá»u khiá»ƒn cáº£m á»©ng táº¡o bá»Ÿi ${e.name}`, e => `ç”± ${e.name} æä¾›çš„è™šæ‹ŸæŒ‰é”®æ ·å¼`, e => `è§¸æŽ§éŠçŽ©ä½ˆå±€ç”± ${e.name} æä¾›`],
    "touch-controller": "Touch controller",
    "true-achievements": "TrueAchievements",
    ui: "UI",
    "unexpected-behavior": "May cause unexpected behavior",
    "united-states": "United States",
    unknown: "Unknown",
    unlimited: "Unlimited",
    unmuted: "Unmuted",
    unofficial: "Unofficial",
    "unofficial-game-list": "Unofficial game list",
    "unsharp-masking": "Unsharp masking",
    upload: "Upload",
    uploaded: "Uploaded",
    "use-mouse-absolute-position": "Use mouse's absolute position",
    "use-this-at-your-own-risk": "Use this at your own risk",
    "user-agent-profile": "User-Agent profile",
    "vertical-scroll-sensitivity": "Vertical scroll sensitivity",
    "vertical-sensitivity": "Vertical sensitivity",
    "vibration-intensity": "Vibration intensity",
    "vibration-status": "Vibration",
    video: "Video",
    "virtual-controller": "Virtual controller",
    "virtual-controller-slot": "Virtual controller slot",
    "visual-quality": "Visual quality",
    "visual-quality-high": "High",
    "visual-quality-low": "Low",
    "visual-quality-normal": "Normal",
    volume: "Volume",
    "wait-time-countdown": "Countdown",
    "wait-time-estimated": "Estimated finish time",
    "waiting-for-input": "Waiting for input...",
    wallpaper: "Wallpaper",
    webgl2: "WebGL2",
    webgpu: "WebGPU",
    "xbox-360-games": "Xbox 360 games",
    "xbox-apps": "Xbox apps"
  };
class Translations {
  static init() {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            Translations.refreshLocale();
            _context.n = 1;
            return Translations.loadTranslations();
          case 1:
            return _context.a(2);
        }
      }, _callee);
    }))();
  }
  static refreshLocale(newLocale) {
    var locale;
    if (newLocale) localStorage.setItem(Translations.KEY_LOCALE, newLocale), locale = newLocale;else locale = localStorage.getItem(Translations.KEY_LOCALE);
    var supportedLocales = Translations.supportedLocales;
    if (!locale) {
      if (locale = window.navigator.language || Translations.EN_US, supportedLocales.indexOf(locale) === -1) locale = Translations.EN_US;
      localStorage.setItem(Translations.KEY_LOCALE, locale);
    }
    Translations.selectedLocale = locale, Translations.selectedLocaleIndex = supportedLocales.indexOf(locale);
  }
  static get(key, values) {
    var text = null;
    if (Translations.foreignTranslations && Translations.selectedLocale !== Translations.EN_US) text = Translations.foreignTranslations[key];
    if (!text) text = Texts[key] || alert(`Missing translation key: ${key}`);
    var translation;
    if (Array.isArray(text)) return translation = text[Translations.selectedLocaleIndex] || text[Translations.enUsIndex], translation(values);
    return translation = text, translation;
  }
  static loadTranslations() {
    var _this2 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!(Translations.selectedLocale === Translations.EN_US)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            try {
              Translations.foreignTranslations = JSON.parse(window.localStorage.getItem(Translations.KEY_TRANSLATIONS));
            } catch (e) {}
            if (Translations.foreignTranslations) {
              _context2.n = 2;
              break;
            }
            _context2.n = 2;
            return _this2.downloadTranslations(Translations.selectedLocale);
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }))();
  }
  static updateTranslations() {
    var _arguments = arguments;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var async;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            async = _arguments.length > 0 && _arguments[0] !== undefined ? _arguments[0] : !1;
            if (!(Translations.selectedLocale === Translations.EN_US)) {
              _context3.n = 1;
              break;
            }
            localStorage.removeItem(Translations.KEY_TRANSLATIONS);
            return _context3.a(2);
          case 1:
            if (!async) {
              _context3.n = 2;
              break;
            }
            Translations.downloadTranslationsAsync(Translations.selectedLocale);
            _context3.n = 3;
            break;
          case 2:
            _context3.n = 3;
            return Translations.downloadTranslations(Translations.selectedLocale);
          case 3:
            return _context3.a(2);
        }
      }, _callee3);
    }))();
  }
  static downloadTranslations(locale) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var translations, _t;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            _context4.p = 0;
            _context4.n = 1;
            return NATIVE_FETCH(GhPagesUtils.getUrl(`translations/${locale}.json`));
          case 1:
            _context4.n = 2;
            return _context4.v.json();
          case 2:
            translations = _context4.v;
            if (localStorage.getItem(Translations.KEY_LOCALE) === locale) window.localStorage.setItem(Translations.KEY_TRANSLATIONS, JSON.stringify(translations)), Translations.foreignTranslations = translations;
            return _context4.a(2, !0);
          case 3:
            _context4.p = 3;
            _t = _context4.v;
            debugger;
            return _context4.a(2, !1);
        }
      }, _callee4, null, [[0, 3]]);
    }))();
  }
  static downloadTranslationsAsync(locale) {
    NATIVE_FETCH(GhPagesUtils.getUrl(`translations/${locale}.json`)).then(resp => resp.json()).then(translations => {
      window.localStorage.setItem(Translations.KEY_TRANSLATIONS, JSON.stringify(translations)), Translations.foreignTranslations = translations;
    });
  }
  static switchLocale(locale) {
    localStorage.setItem(Translations.KEY_LOCALE, locale);
  }
}
_Translations = Translations;
_defineProperty(Translations, "EN_US", "en-US");
_defineProperty(Translations, "KEY_LOCALE", "BetterXcloud.Locale");
_defineProperty(Translations, "KEY_TRANSLATIONS", "BetterXcloud.Locale.Translations");
_defineProperty(Translations, "selectedLocaleIndex", -1);
_defineProperty(Translations, "selectedLocale", "en-US");
_defineProperty(Translations, "supportedLocales", Object.keys(SUPPORTED_LANGUAGES));
_defineProperty(Translations, "foreignTranslations", {});
_defineProperty(Translations, "enUsIndex", _Translations.supportedLocales.indexOf(_Translations.EN_US));
var t = Translations.get;
Translations.init();
class NavigationUtils {
  static setNearby($elm, nearby) {
    $elm.nearby = $elm.nearby || {};
    var key;
    for (key in nearby) $elm.nearby[key] = nearby[key];
  }
}
var setNearby = NavigationUtils.setNearby;
var ButtonStyleClass = {
  1: "bx-primary",
  2: "bx-warning",
  4: "bx-danger",
  8: "bx-ghost",
  16: "bx-frosted",
  32: "bx-drop-shadow",
  64: "bx-focusable",
  128: "bx-full-width",
  256: "bx-full-height",
  512: "bx-auto-height",
  1024: "bx-tall",
  2048: "bx-circular",
  4096: "bx-normal-case",
  8192: "bx-normal-link"
};
function createElement(elmName, props) {
  for (var _len2 = arguments.length, _ = new Array(_len2 > 2 ? _len2 - 2 : 0), _key2 = 2; _key2 < _len2; _key2++) {
    _[_key2 - 2] = arguments[_key2];
  }
  var $elm,
    hasNs = props && "xmlns" in props;
  if (hasNs) $elm = document.createElementNS(props.xmlns, elmName), delete props.xmlns;else $elm = document.createElement(elmName);
  if (props) {
    if (props._nearby) setNearby($elm, props._nearby), delete props._nearby;
    if (props._on) {
      for (var name in props._on) $elm.addEventListener(name, props._on[name]);
      delete props._on;
    }
    if (props._dataset) {
      for (var _name in props._dataset) $elm.dataset[_name] = props._dataset[_name];
      delete props._dataset;
    }
    for (var key in props) {
      if ($elm.hasOwnProperty(key)) continue;
      var value = props[key];
      if (hasNs) $elm.setAttributeNS(null, key, value);else $elm.setAttribute(key, value);
    }
  }
  for (var i = 2, size = arguments.length; i < size; i++) {
    var arg = arguments[i];
    if (arg !== null && arg !== !1 && typeof arg !== "undefined") $elm.append(arg);
  }
  return $elm;
}
var domParser = new DOMParser();
function createSvgIcon(icon) {
  return domParser.parseFromString(icon, "image/svg+xml").documentElement;
}
var ButtonStyleIndices = Object.keys(ButtonStyleClass).map(i => parseInt(i));
function createButton(options) {
  var $btn;
  if (options.url) $btn = CE("a", {
    class: "bx-button",
    href: options.url,
    target: "_blank"
  });else $btn = CE("button", {
    class: "bx-button",
    type: "button"
  }), options.disabled && ($btn.disabled = !0);
  var style = options.style || 0;
  if (style) {
    var index;
    var _iterator2 = _createForOfIteratorHelper(ButtonStyleIndices),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        index = _step2.value;
        style & index && $btn.classList.add(ButtonStyleClass[index]);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  }
  if (options.classes && $btn.classList.add(...options.classes), options.icon && $btn.appendChild(createSvgIcon(options.icon)), options.label && $btn.appendChild(CE("span", !1, options.label)), options.title && $btn.setAttribute("title", options.title), options.onClick && $btn.addEventListener("click", options.onClick), $btn.tabIndex = typeof options.tabIndex === "number" ? options.tabIndex : 0, options.secondaryText) $btn.classList.add("bx-button-multi-lines"), $btn.appendChild(CE("span", !1, options.secondaryText));
  for (var key in options.attributes) if (!$btn.hasOwnProperty(key)) $btn.setAttribute(key, options.attributes[key]);
  return $btn;
}
function createSettingRow(label, $control) {
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var $label,
    $row = CE("label", {
      class: "bx-settings-row"
    }, $label = CE("span", {
      class: "bx-settings-label"
    }, options.icon && createSvgIcon(options.icon), label, options.$note), $control);
  if (options.pref) $row.prefKey = options.pref;
  if (options.onContextMenu) $row.addEventListener("contextmenu", options.onContextMenu);
  var $link = $label.querySelector("a");
  if ($link) $link.classList.add("bx-focusable"), setNearby($label, {
    focus: $link
  });
  if (setNearby($row, {
    orientation: options.multiLines ? "vertical" : "horizontal"
  }), options.multiLines) $row.dataset.multiLines = "true";
  if ($control instanceof HTMLElement && $control.id) $row.htmlFor = $control.id;
  return $row;
}
function getReactProps($elm) {
  for (var key in $elm) if (key.startsWith("__reactProps")) return $elm[key];
  return null;
}
function escapeHtml(html) {
  var text = document.createTextNode(html),
    $span = document.createElement("span");
  return $span.appendChild(text), $span.innerHTML;
}
function isElementVisible($elm) {
  var rect = $elm.getBoundingClientRect();
  return (rect.x >= 0 || rect.y >= 0) && !!rect.width && !!rect.height;
}
function removeChildElements($parent) {
  if ($parent instanceof HTMLDivElement && $parent.classList.contains("bx-select")) $parent = $parent.querySelector("select");
  while ($parent.firstElementChild) $parent.firstElementChild.remove();
}
function clearDataSet($elm) {
  Object.keys($elm.dataset).forEach(key => {
    delete $elm.dataset[key];
  });
}
function renderPresetsList($select, allPresets, selectedValue) {
  var options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  if (removeChildElements($select), options.addOffValue) {
    var $option = CE("option", {
      value: 0
    }, t("off"));
    $option.selected = selectedValue === 0, $select.appendChild($option);
  }
  var groups = {
      default: t("default") + " ðŸ”’",
      custom: t("custom")
    },
    key;
  for (key in groups) {
    var $optGroup = CE("optgroup", {
      label: groups[key]
    });
    var _iterator3 = _createForOfIteratorHelper(allPresets[key]),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var id = _step3.value;
        var record = allPresets.data[id],
          selected = selectedValue === record.id,
          name = options.selectedIndicator && selected ? "âœ… " + record.name : record.name,
          _$option = CE("option", {
            value: record.id
          }, name);
        if (selected) _$option.selected = !0;
        $optGroup.appendChild(_$option);
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    if ($optGroup.hasChildNodes()) $select.appendChild($optGroup);
  }
}
function calculateSelectBoxes($root) {
  var selects = Array.from($root.querySelectorAll("div.bx-select:not([data-calculated]) select"));
  for (var _i = 0, _selects = selects; _i < _selects.length; _i++) {
    var $select = _selects[_i];
    var $parent = $select.parentElement;
    if ($parent.classList.contains("bx-full-width")) {
      $parent.dataset.calculated = "true";
      continue;
    }
    var rect = $select.getBoundingClientRect(),
      $label = void 0,
      width = Math.ceil(rect.width);
    if (!width) continue;
    if ($label = $parent.querySelector($select.multiple ? ".bx-select-value" : "div"), $parent.isControllerFriendly) {
      if ($select.multiple) width += 20;
      if ($select.querySelector("optgroup")) width -= 15;
    } else width += 10;
    $select.style.left = "0", $label.style.minWidth = width + "px", $parent.dataset.calculated = "true";
  }
}
var FILE_SIZE_UNITS = ["B", "KB", "MB", "GB", "TB"];
function humanFileSize(size) {
  var i = size == 0 ? 0 : Math.floor(Math.log(size) / Math.log(1024));
  return (size / Math.pow(1024, i)).toFixed(1) + " " + FILE_SIZE_UNITS[i];
}
function secondsToHm(seconds) {
  var h = Math.floor(seconds / 3600),
    m = Math.floor(seconds % 3600 / 60) + 1;
  if (m === 60) h += 1, m = 0;
  var output = [];
  return h > 0 && output.push(`${h}h`), m > 0 && output.push(`${m}m`), output.join(" ");
}
function escapeCssSelector(name) {
  return name.replaceAll(".", "-");
}
var CE = createElement;
window.BX_CE = createElement;
class Toast {
  constructor() {
    _defineProperty(this, "LOG_TAG", "Toast");
    _defineProperty(this, "$wrapper", void 0);
    _defineProperty(this, "$msg", void 0);
    _defineProperty(this, "$status", void 0);
    _defineProperty(this, "stack", []);
    _defineProperty(this, "isShowing", !1);
    _defineProperty(this, "timeoutId", void 0);
    _defineProperty(this, "DURATION", 3000);
    _defineProperty(this, "hide", () => {
      this.timeoutId = null;
      var classList = this.$wrapper.classList;
      classList.remove("bx-show"), classList.add("bx-hide");
    });
    BxLogger.info(this.LOG_TAG, "constructor()"), this.$wrapper = CE("div", {
      class: "bx-toast bx-offscreen"
    }, this.$msg = CE("span", {
      class: "bx-toast-msg"
    }), this.$status = CE("span", {
      class: "bx-toast-status"
    })), this.$wrapper.addEventListener("transitionend", e => {
      var classList = this.$wrapper.classList;
      if (classList.contains("bx-hide")) classList.remove("bx-offscreen", "bx-hide"), classList.add("bx-offscreen"), this.showNext();
    }), document.documentElement.appendChild(this.$wrapper);
  }
  show(msg, status) {
    var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    options = options || {};
    var args = Array.from(arguments);
    if (options.instant) this.stack = [args], this.showNext();else this.stack.push(args), !this.isShowing && this.showNext();
  }
  showNext() {
    if (!this.stack.length) {
      this.isShowing = !1;
      return;
    }
    this.isShowing = !0, this.timeoutId && clearTimeout(this.timeoutId), this.timeoutId = window.setTimeout(this.hide, this.DURATION);
    var _this$stack$shift = this.stack.shift(),
      _this$stack$shift2 = _slicedToArray(_this$stack$shift, 3),
      msg = _this$stack$shift2[0],
      status = _this$stack$shift2[1],
      options = _this$stack$shift2[2];
    if (options && options.html) this.$msg.innerHTML = msg;else this.$msg.textContent = msg;
    if (status) this.$status.classList.remove("bx-gone"), this.$status.textContent = status;else this.$status.classList.add("bx-gone");
    var classList = this.$wrapper.classList;
    classList.remove("bx-offscreen", "bx-hide"), classList.add("bx-show");
  }
  static show(msg, status) {
    var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    Toast.getInstance().show(msg, status, options);
  }
  static showNext() {
    Toast.getInstance().showNext();
  }
}
_Toast = Toast;
_defineProperty(Toast, "instance", void 0);
_defineProperty(Toast, "getInstance", () => {
  var _Toast$instance;
  return (_Toast$instance = _Toast.instance) !== null && _Toast$instance !== void 0 ? _Toast$instance : _Toast.instance = new _Toast();
});
class MicrophoneShortcut {
  static toggle() {
    var showToast = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !0;
    if (!window.BX_EXPOSED.streamSession) return !1;
    var enableMic = window.BX_EXPOSED.streamSession._microphoneState === "Enabled" ? !1 : !0;
    try {
      return window.BX_EXPOSED.streamSession.tryEnableChatAsync(enableMic), showToast && Toast.show(t("microphone"), t(enableMic ? "unmuted" : "muted"), {
        instant: !0
      }), enableMic;
    } catch (e) {
      console.log(e);
    }
    return !1;
  }
}
class LocalDb {
  constructor() {
    _defineProperty(this, "db", void 0);
  }
  open() {
    return new Promise((resolve, reject) => {
      if (this.db) {
        resolve(this.db);
        return;
      }
      var request = window.indexedDB.open(LocalDb.DB_NAME, LocalDb.DB_VERSION);
      request.onupgradeneeded = e => {
        var db = e.target.result;
        if (db.objectStoreNames.contains("undefined")) db.deleteObjectStore("undefined");
        if (!db.objectStoreNames.contains(LocalDb.TABLE_VIRTUAL_CONTROLLERS)) db.createObjectStore(LocalDb.TABLE_VIRTUAL_CONTROLLERS, {
          keyPath: "id",
          autoIncrement: !0
        });
        if (!db.objectStoreNames.contains(LocalDb.TABLE_CONTROLLER_SHORTCUTS)) db.createObjectStore(LocalDb.TABLE_CONTROLLER_SHORTCUTS, {
          keyPath: "id",
          autoIncrement: !0
        });
        if (!db.objectStoreNames.contains(LocalDb.TABLE_CONTROLLER_SETTINGS)) db.createObjectStore(LocalDb.TABLE_CONTROLLER_SETTINGS, {
          keyPath: "id"
        });
        if (!db.objectStoreNames.contains(LocalDb.TABLE_CONTROLLER_CUSTOMIZATIONS)) db.createObjectStore(LocalDb.TABLE_CONTROLLER_CUSTOMIZATIONS, {
          keyPath: "id",
          autoIncrement: !0
        });
        if (!db.objectStoreNames.contains(LocalDb.TABLE_KEYBOARD_SHORTCUTS)) db.createObjectStore(LocalDb.TABLE_KEYBOARD_SHORTCUTS, {
          keyPath: "id",
          autoIncrement: !0
        });
      }, request.onerror = e => {
        console.log(e), alert(e.target.error.message), reject && reject();
      }, request.onsuccess = e => {
        this.db = e.target.result, resolve(this.db);
      };
    });
  }
}
_LocalDb = LocalDb;
_defineProperty(LocalDb, "instance", void 0);
_defineProperty(LocalDb, "getInstance", () => {
  var _LocalDb$instance;
  return (_LocalDb$instance = _LocalDb.instance) !== null && _LocalDb$instance !== void 0 ? _LocalDb$instance : _LocalDb.instance = new _LocalDb();
});
_defineProperty(LocalDb, "DB_NAME", "BetterXcloud");
_defineProperty(LocalDb, "DB_VERSION", 4);
_defineProperty(LocalDb, "TABLE_VIRTUAL_CONTROLLERS", "virtual_controllers");
_defineProperty(LocalDb, "TABLE_CONTROLLER_SHORTCUTS", "controller_shortcuts");
_defineProperty(LocalDb, "TABLE_CONTROLLER_CUSTOMIZATIONS", "controller_customizations");
_defineProperty(LocalDb, "TABLE_CONTROLLER_SETTINGS", "controller_settings");
_defineProperty(LocalDb, "TABLE_KEYBOARD_SHORTCUTS", "keyboard_shortcuts");
var BypassServers = {
    br: t("brazil"),
    jp: t("japan"),
    kr: t("korea"),
    pl: t("poland"),
    us: t("united-states")
  },
  BypassServerIps = {
    br: "169.150.198.66",
    kr: "121.125.60.151",
    jp: "138.199.21.239",
    pl: "45.134.212.66",
    us: "143.244.47.65"
  };
class BaseSettingsStorage {
  constructor(storageKey, definitions) {
    _defineProperty(this, "storage", void 0);
    _defineProperty(this, "storageKey", void 0);
    _defineProperty(this, "_settings", void 0);
    _defineProperty(this, "definitions", void 0);
    this.storage = window.localStorage, this.storageKey = storageKey;
    for (var _i2 = 0, _Object$entries = Object.entries(definitions); _i2 < _Object$entries.length; _i2++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i2], 2),
        _ = _Object$entries$_i[0],
        setting = _Object$entries$_i[1];
      if (typeof setting.requiredVariants === "string") setting.requiredVariants = [setting.requiredVariants];
      if (setting.ready) setting.ready.call(this, setting), delete setting.ready;
    }
    this.definitions = definitions, this._settings = null;
  }
  get settings() {
    if (this._settings) return this._settings;
    var settings = JSON.parse(this.storage.getItem(this.storageKey) || "{}");
    for (var key in settings) settings[key] = this.validateValue("get", key, settings[key]);
    return this._settings = settings, settings;
  }
  getDefinition(key) {
    if (!this.definitions[key]) return alert("Request invalid definition: " + key), {};
    return this.definitions[key];
  }
  hasSetting(key) {
    return key in this.settings;
  }
  getSetting(key) {
    var checkUnsupported = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !0;
    var definition = this.definitions[key];
    if (definition.requiredVariants && !definition.requiredVariants.includes(SCRIPT_VARIANT)) return isPlainObject(definition.default) ? deepClone(definition.default) : definition.default;
    if (checkUnsupported && definition.unsupported) if ("unsupportedValue" in definition) return definition.unsupportedValue;else return isPlainObject(definition.default) ? deepClone(definition.default) : definition.default;
    if (!(key in this.settings)) this.settings[key] = this.validateValue("get", key, null);
    return isPlainObject(this.settings[key]) ? deepClone(this.settings[key]) : this.settings[key];
  }
  setSetting(key, value, origin) {
    if (value = this.validateValue("set", key, value), this.settings[key] = this.validateValue("get", key, value), this.saveSettings(), origin === "ui") if (isStreamPref(key)) BxEventBus.Stream.emit("setting.changed", {
      storageKey: this.storageKey,
      settingKey: key
    });else BxEventBus.Script.emit("setting.changed", {
      storageKey: this.storageKey,
      settingKey: key
    });
    return value;
  }
  saveSettings() {
    this.storage.setItem(this.storageKey, JSON.stringify(this.settings));
  }
  validateValue(action, key, value) {
    var def = this.definitions[key];
    if (!def) return value;
    if (typeof value === "undefined" || value === null) value = def.default;
    if (def.transformValue && action === "get") value = def.transformValue.get.call(def, value);
    if ("min" in def) value = Math.max(def.min, value);
    if ("max" in def) value = Math.min(def.max, value);
    if ("options" in def) {
      if (!(value in def.options)) value = def.default;
    } else if ("multipleOptions" in def) {
      if (value.length) {
        var validOptions = Object.keys(def.multipleOptions);
        value.forEach((item2, idx) => {
          validOptions.indexOf(item2) === -1 && value.splice(idx, 1);
        });
      }
      if (!value.length) value = def.default;
    }
    if (def.transformValue && action === "set") value = def.transformValue.set.call(def, value);
    return value;
  }
  getLabel(key) {
    return this.definitions[key].label || key;
  }
  getValueText(key, value) {
    var definition = this.definitions[key];
    if ("min" in definition) {
      var params = definition.params;
      if (params.customTextValue) {
        if (definition.transformValue) value = definition.transformValue.get.call(definition, value);
        var text = params.customTextValue(value, definition.min, definition.max);
        if (text) return text;
      }
      return value.toString();
    } else if ("options" in definition) {
      var options = definition.options;
      if (value in options) return options[value];
    } else if (typeof value === "boolean") return value ? t("on") : t("off");
    return value.toString();
  }
  deleteSetting(pref) {
    if (this.hasSetting(pref)) return delete this.settings[pref], this.saveSettings(), !0;
    return !1;
  }
}
function getSupportedCodecProfiles() {
  var options = {
    default: t("default")
  };
  if (typeof RTCRtpReceiver === "undefined" || !("getCapabilities" in RTCRtpReceiver)) return options;
  var hasLowCodec = !1,
    hasNormalCodec = !1,
    hasHighCodec = !1,
    codecs = RTCRtpReceiver.getCapabilities("video").codecs;
  var _iterator4 = _createForOfIteratorHelper(codecs),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var codec = _step4.value;
      if (codec.mimeType.toLowerCase() !== "video/h264" || !codec.sdpFmtpLine) continue;
      var fmtp = codec.sdpFmtpLine.toLowerCase();
      if (fmtp.includes("profile-level-id=4d")) hasHighCodec = !0;else if (fmtp.includes("profile-level-id=42e")) hasNormalCodec = !0;else if (fmtp.includes("profile-level-id=420")) hasLowCodec = !0;
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  if (hasLowCodec) if (!hasNormalCodec && !hasHighCodec) options["default"] = `${t("visual-quality-low")} (${t("default")})`;else options["low"] = t("visual-quality-low");
  if (hasNormalCodec) if (!hasLowCodec && !hasHighCodec) options["default"] = `${t("visual-quality-normal")} (${t("default")})`;else options["normal"] = t("visual-quality-normal");
  if (hasHighCodec) if (!hasLowCodec && !hasNormalCodec) options["default"] = `${t("visual-quality-high")} (${t("default")})`;else options["high"] = t("visual-quality-high");
  return options;
}
class GlobalSettingsStorage extends BaseSettingsStorage {
  constructor() {
    super("BetterXcloud", GlobalSettingsStorage.DEFINITIONS);
  }
}
_defineProperty(GlobalSettingsStorage, "DEFINITIONS", {
  "version.lastCheck": {
    default: 0
  },
  "version.latest": {
    default: ""
  },
  "version.current": {
    default: ""
  },
  "bx.locale": {
    label: t("language"),
    default: localStorage.getItem("BetterXcloud.Locale") || "en-US",
    options: SUPPORTED_LANGUAGES
  },
  "server.region": {
    label: t("region"),
    note: CE("a", {
      target: "_blank",
      href: "https://umap.openstreetmap.fr/en/map/xbox-cloud-gaming-servers_1135022"
    }, t("server-locations")),
    default: "default"
  },
  "server.bypassRestriction": {
    label: t("bypass-region-restriction"),
    note: "âš ï¸ " + t("use-this-at-your-own-risk"),
    default: "off",
    optionsGroup: t("region"),
    options: Object.assign({
      off: t("off")
    }, BypassServers)
  },
  "stream.locale": {
    label: t("preferred-game-language"),
    default: "default",
    options: {
      default: t("default"),
      "ar-SA": "Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©",
      "bg-BG": "Ð‘ÑŠÐ»Ð³Ð°Ñ€ÑÐºÐ¸",
      "cs-CZ": "ÄeÅ¡tina",
      "da-DK": "dansk",
      "de-DE": "Deutsch",
      "el-GR": "Î•Î»Î»Î·Î½Î¹ÎºÎ¬",
      "en-GB": "English (UK)",
      "en-US": "English (US)",
      "es-ES": "espaÃ±ol (EspaÃ±a)",
      "es-MX": "espaÃ±ol (LatinoamÃ©rica)",
      "fi-FI": "suomi",
      "fr-FR": "franÃ§ais",
      "he-IL": "×¢×‘×¨×™×ª",
      "hu-HU": "magyar",
      "it-IT": "italiano",
      "ja-JP": "æ—¥æœ¬èªž",
      "ko-KR": "í•œêµ­ì–´",
      "nb-NO": "norsk bokmÃ¥l",
      "nl-NL": "Nederlands",
      "pl-PL": "polski",
      "pt-BR": "portuguÃªs (Brasil)",
      "pt-PT": "portuguÃªs (Portugal)",
      "ro-RO": "RomÃ¢nÄƒ",
      "ru-RU": "Ñ€ÑƒÑÑÐºÐ¸Ð¹",
      "sk-SK": "slovenÄina",
      "sv-SE": "svenska",
      "th-TH": "à¹„à¸—à¸¢",
      "tr-TR": "TÃ¼rkÃ§e",
      "zh-CN": "ä¸­æ–‡(ç®€ä½“)",
      "zh-TW": "ä¸­æ–‡ (ç¹é«”)"
    }
  },
  "stream.video.resolution": {
    label: t("target-resolution"),
    default: "auto",
    options: {
      auto: t("default"),
      "720p": "720p",
      "1080p": "1080p",
      "1080p-hq": "1080p (HQ)"
    },
    suggest: {
      lowest: "720p",
      highest: "1080p-hq"
    }
  },
  "stream.video.codecProfile": {
    label: t("visual-quality"),
    default: "default",
    options: getSupportedCodecProfiles(),
    ready: setting => {
      var options = setting.options,
        keys = Object.keys(options);
      if (keys.length <= 1) setting.unsupported = !0, setting.unsupportedNote = "âš ï¸ " + t("browser-unsupported-feature");
      setting.suggest = {
        lowest: keys.length === 1 ? keys[0] : keys[1],
        highest: keys[keys.length - 1]
      };
    }
  },
  "server.ipv6.prefer": {
    label: t("prefer-ipv6-server"),
    default: !1
  },
  "screenshot.applyFilters": {
    requiredVariants: "full",
    label: t("screenshot-apply-filters"),
    default: !1
  },
  "ui.splashVideo.skip": {
    label: t("skip-splash-video"),
    default: !1
  },
  "ui.systemMenu.hideHandle": {
    label: "â£¿ " + t("hide-system-menu-icon"),
    default: !1
  },
  "ui.imageQuality": {
    requiredVariants: "full",
    label: t("image-quality"),
    default: 90,
    min: 10,
    max: 90,
    params: {
      steps: 10,
      exactTicks: 20,
      hideSlider: !0,
      customTextValue(value, min, max) {
        if (value === 90) return t("default");
        return value + "%";
      }
    }
  },
  "ui.theme": {
    label: t("theme"),
    default: "default",
    options: {
      default: t("default"),
      "dark-oled": t("oled")
    }
  },
  "stream.video.combineAudio": {
    requiredVariants: "full",
    label: t("combine-audio-video-streams"),
    default: !1,
    experimental: !0,
    note: t("combine-audio-video-streams-summary")
  },
  "touchController.mode": {
    requiredVariants: "full",
    label: t("availability"),
    default: "all",
    options: {
      default: t("default"),
      off: t("off"),
      all: t("all-games")
    },
    unsupported: !STATES.userAgent.capabilities.touch,
    unsupportedValue: "default"
  },
  "touchController.autoOff": {
    requiredVariants: "full",
    label: t("tc-auto-off"),
    default: !1,
    unsupported: !STATES.userAgent.capabilities.touch
  },
  "touchController.opacity.default": {
    requiredVariants: "full",
    label: t("default-opacity"),
    default: 100,
    min: 10,
    max: 100,
    params: {
      steps: 10,
      suffix: "%",
      ticks: 10,
      hideSlider: !0
    },
    unsupported: !STATES.userAgent.capabilities.touch
  },
  "touchController.style.standard": {
    requiredVariants: "full",
    label: t("tc-standard-layout-style"),
    default: "default",
    options: {
      default: t("default"),
      white: t("tc-all-white"),
      muted: t("tc-muted-colors")
    },
    unsupported: !STATES.userAgent.capabilities.touch
  },
  "touchController.style.custom": {
    requiredVariants: "full",
    label: t("tc-custom-layout-style"),
    default: "default",
    options: {
      default: t("default"),
      muted: t("tc-muted-colors")
    },
    unsupported: !STATES.userAgent.capabilities.touch
  },
  "ui.streamMenu.simplify": {
    label: t("simplify-stream-menu"),
    default: !1
  },
  "mkb.cursor.hideIdle": {
    requiredVariants: "full",
    label: t("hide-idle-cursor"),
    default: !1
  },
  "ui.feedbackDialog.disabled": {
    requiredVariants: "full",
    label: t("disable-post-stream-feedback-dialog"),
    default: !1
  },
  "stream.video.maxBitrate": {
    requiredVariants: "full",
    label: t("bitrate-video-maximum"),
    note: "âš ï¸ " + t("unexpected-behavior"),
    default: 0,
    min: 102400,
    max: 15360000,
    transformValue: {
      get(value) {
        return value === 0 ? this.max : value;
      },
      set(value) {
        return value === this.max ? 0 : value;
      }
    },
    params: {
      steps: 102400,
      exactTicks: 5120000,
      customTextValue: (value, min, max) => {
        if (value = parseInt(value), value === max) return t("unlimited");else return (value / 1024000).toFixed(1) + " Mb/s";
      }
    },
    suggest: {
      highest: 0
    }
  },
  "gameBar.position": {
    requiredVariants: "full",
    label: t("position"),
    default: "bottom-left",
    options: {
      off: t("off"),
      "bottom-left": t("bottom-left"),
      "bottom-right": t("bottom-right")
    }
  },
  "ui.controllerStatus.show": {
    label: t("show-controller-connection-status"),
    default: !0
  },
  "mkb.enabled": {
    requiredVariants: "full",
    label: t("enable-mkb"),
    default: !1,
    unsupported: !STATES.userAgent.capabilities.mkb || !STATES.browser.capabilities.mkb,
    ready: setting => {
      var note, url;
      if (setting.unsupported) note = t("browser-unsupported-feature"), url = "https://github.com/redphx/better-xcloud/issues/206#issuecomment-1920475657";else note = t("mkb-disclaimer"), url = "https://better-xcloud.github.io/mouse-and-keyboard/#disclaimer";
      setting.unsupportedNote = () => CE("a", {
        href: url,
        target: "_blank"
      }, "âš ï¸ " + note);
    }
  },
  "nativeMkb.mode": {
    requiredVariants: "full",
    label: t("native-mkb"),
    default: "default",
    options: {
      default: t("default"),
      off: t("off"),
      on: t("on")
    },
    ready: setting => {
      if (STATES.browser.capabilities.emulatedNativeMkb) ;else if (UserAgent.isMobile()) setting.unsupported = !0, setting.unsupportedValue = "off", delete setting.options["default"], delete setting.options["on"];else delete setting.options["on"];
    }
  },
  "nativeMkb.forcedGames": {
    label: t("force-native-mkb-games"),
    default: [],
    unsupported: !AppInterface && UserAgent.isMobile(),
    ready: setting => {
      if (!setting.unsupported) setting.multipleOptions = GhPagesUtils.getNativeMkbCustomList(!0), BxEventBus.Script.once("list.forcedNativeMkb.updated", payload => {
        setting.multipleOptions = payload.data.data;
      });
    },
    params: {
      size: 6
    }
  },
  "ui.reduceAnimations": {
    label: t("reduce-animations"),
    default: !1
  },
  "loadingScreen.gameArt.show": {
    requiredVariants: "full",
    label: t("show-game-art"),
    default: !0
  },
  "loadingScreen.waitTime.show": {
    label: t("show-wait-time"),
    default: !0
  },
  "loadingScreen.rocket": {
    label: t("rocket-animation"),
    default: "show",
    options: {
      show: t("rocket-always-show"),
      "hide-queue": t("rocket-hide-queue"),
      hide: t("rocket-always-hide")
    }
  },
  "ui.controllerFriendly": {
    label: t("controller-friendly-ui"),
    default: BX_FLAGS.DeviceInfo.deviceType !== "unknown"
  },
  "ui.layout": {
    requiredVariants: "full",
    label: t("layout"),
    default: "default",
    options: {
      default: t("default"),
      normal: t("normal"),
      tv: t("smart-tv")
    }
  },
  "ui.hideScrollbar": {
    label: t("hide-scrollbar"),
    default: !1
  },
  "ui.hideSections": {
    requiredVariants: "full",
    label: t("hide-sections"),
    default: [],
    multipleOptions: {
      news: t("section-news"),
      friends: t("section-play-with-friends"),
      "native-mkb": t("section-native-mkb"),
      touch: t("section-touch"),
      "most-popular": t("section-most-popular"),
      byog: t("stream-your-own-game"),
      "recently-added": t("section-recently-added"),
      "leaving-soon": t("section-leaving-soon"),
      genres: t("section-genres"),
      "all-games": t("section-all-games")
    },
    params: {
      size: 0
    }
  },
  "ui.gameCard.waitTime.show": {
    requiredVariants: "full",
    label: t("show-wait-time-in-game-card"),
    default: !0
  },
  "block.tracking": {
    label: t("disable-xcloud-analytics"),
    default: !1
  },
  "block.features": {
    requiredVariants: "full",
    label: t("disable-features"),
    default: [],
    multipleOptions: {
      chat: t("chat"),
      friends: t("friends-followers"),
      byog: t("stream-your-own-game"),
      "notifications-invites": t("notifications") + ": " + t("invites"),
      "notifications-achievements": t("notifications") + ": " + t("achievements"),
      "remote-play": t("remote-play")
    }
  },
  "userAgent.profile": {
    label: t("user-agent-profile"),
    note: "âš ï¸ " + t("unexpected-behavior"),
    default: BX_FLAGS.DeviceInfo.deviceType === "android-tv" || BX_FLAGS.DeviceInfo.deviceType === "webos" ? "vr-oculus" : "default",
    options: {
      default: t("default"),
      "windows-edge": "Edge + Windows",
      "macos-safari": "Safari + macOS",
      "vr-oculus": "Android TV",
      "smarttv-generic": "Smart TV",
      "smarttv-tizen": "Samsung Smart TV",
      custom: t("custom")
    }
  },
  "audio.mic.onPlaying": {
    label: t("enable-mic-on-startup"),
    default: !1
  },
  "audio.volume.booster.enabled": {
    requiredVariants: "full",
    label: t("enable-volume-control"),
    default: !1
  },
  "xhome.video.resolution": {
    requiredVariants: "full",
    default: "1080p",
    options: {
      "720p": "720p",
      "1080p": "1080p",
      "1080p-hq": "1080p (HQ)"
    }
  },
  "xhome.ipv6.prefer": {
    requiredVariants: "full",
    default: !1
  },
  "game.fortnite.forceConsole": {
    requiredVariants: "full",
    label: "ðŸŽ® " + t("fortnite-force-console-version"),
    default: !1,
    note: t("fortnite-allow-stw-mode")
  }
});
class BaseLocalTable {
  constructor(tableName) {
    _defineProperty(this, "tableName", void 0);
    this.tableName = tableName;
  }
  prepareTable() {
    var _arguments2 = arguments,
      _this3 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var type;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            type = _arguments2.length > 0 && _arguments2[0] !== undefined ? _arguments2[0] : "readonly";
            _context5.n = 1;
            return LocalDb.getInstance().open();
          case 1:
            return _context5.a(2, _context5.v.transaction(_this3.tableName, type).objectStore(_this3.tableName));
        }
      }, _callee5);
    }))();
  }
  call(method) {
    return new Promise(resolve => {
      var request = method.call(null, ...Array.from(arguments).slice(1));
      request.onsuccess = e => {
        resolve(e.target.result);
      };
    });
  }
  count() {
    var _this4 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      var table;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return _this4.prepareTable();
          case 1:
            table = _context6.v;
            return _context6.a(2, _this4.call(table.count.bind(table)));
        }
      }, _callee6);
    }))();
  }
  add(data) {
    var _arguments3 = arguments,
      _this5 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
      var table;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            _context7.n = 1;
            return _this5.prepareTable("readwrite");
          case 1:
            table = _context7.v;
            return _context7.a(2, _this5.call(table.add.bind(table), ..._arguments3));
        }
      }, _callee7);
    }))();
  }
  put(data) {
    var _arguments4 = arguments,
      _this6 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
      var table;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            _context8.n = 1;
            return _this6.prepareTable("readwrite");
          case 1:
            table = _context8.v;
            return _context8.a(2, _this6.call(table.put.bind(table), ..._arguments4));
        }
      }, _callee8);
    }))();
  }
  delete(id) {
    var _arguments5 = arguments,
      _this7 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
      var table;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            _context9.n = 1;
            return _this7.prepareTable("readwrite");
          case 1:
            table = _context9.v;
            return _context9.a(2, _this7.call(table.delete.bind(table), ..._arguments5));
        }
      }, _callee9);
    }))();
  }
  get(id) {
    var _arguments6 = arguments,
      _this8 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
      var table;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            _context0.n = 1;
            return _this8.prepareTable();
          case 1:
            table = _context0.v;
            return _context0.a(2, _this8.call(table.get.bind(table), ..._arguments6));
        }
      }, _callee0);
    }))();
  }
  getAll() {
    var _arguments7 = arguments,
      _this9 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
      var table, all, results;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            _context1.n = 1;
            return _this9.prepareTable();
          case 1:
            table = _context1.v;
            _context1.n = 2;
            return _this9.call(table.getAll.bind(table), ..._arguments7);
          case 2:
            all = _context1.v;
            results = {};
            return _context1.a(2, (all.forEach(item2 => {
              results[item2.id] = item2;
            }), results));
        }
      }, _callee1);
    }))();
  }
}
class BasePresetsTable extends BaseLocalTable {
  newPreset(name, data) {
    var _this0 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
      var newRecord;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            newRecord = {
              name,
              data
            };
            _context10.n = 1;
            return _this0.add(newRecord);
          case 1:
            return _context10.a(2, _context10.v);
        }
      }, _callee10);
    }))();
  }
  updatePreset(preset) {
    var _this1 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.n) {
          case 0:
            _context11.n = 1;
            return _this1.put(preset);
          case 1:
            return _context11.a(2, _context11.v);
        }
      }, _callee11);
    }))();
  }
  deletePreset(id) {
    var _this10 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            return _context12.a(2, _this10.delete(id));
        }
      }, _callee12);
    }))();
  }
  getPreset(id) {
    var _this11 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
      var preset;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            if (!(id === 0)) {
              _context13.n = 1;
              break;
            }
            return _context13.a(2, null);
          case 1:
            if (!(id < 0)) {
              _context13.n = 2;
              break;
            }
            return _context13.a(2, _this11.DEFAULT_PRESETS[id]);
          case 2:
            _context13.n = 3;
            return _this11.get(id);
          case 3:
            preset = _context13.v;
            if (!preset) preset = _this11.DEFAULT_PRESETS[_this11.DEFAULT_PRESET_ID];
            return _context13.a(2, preset);
        }
      }, _callee13);
    }))();
  }
  getPresets() {
    var _this12 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
      var all, presets, items, id, item2, _t2;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            all = deepClone(_this12.DEFAULT_PRESETS), presets = {
              default: Object.keys(_this12.DEFAULT_PRESETS).map(key => parseInt(key)),
              custom: [],
              data: {}
            };
            _context14.n = 1;
            return _this12.count();
          case 1:
            _t2 = _context14.v;
            if (!(_t2 > 0)) {
              _context14.n = 3;
              break;
            }
            _context14.n = 2;
            return _this12.getAll();
          case 2:
            items = _context14.v;
            for (id in items) {
              item2 = items[id];
              presets.custom.push(item2.id), all[item2.id] = item2;
            }
          case 3:
            return _context14.a(2, (presets.data = all, presets));
        }
      }, _callee14);
    }))();
  }
  getPresetsData() {
    var _this13 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
      var presetsData, id, preset, items, _id, item2, _t3;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            presetsData = {};
            for (id in _this13.DEFAULT_PRESETS) {
              preset = _this13.DEFAULT_PRESETS[id];
              presetsData[id] = deepClone(preset.data);
            }
            _context15.n = 1;
            return _this13.count();
          case 1:
            _t3 = _context15.v;
            if (!(_t3 > 0)) {
              _context15.n = 3;
              break;
            }
            _context15.n = 2;
            return _this13.getAll();
          case 2:
            items = _context15.v;
            for (_id in items) {
              item2 = items[_id];
              presetsData[item2.id] = item2.data;
            }
          case 3:
            return _context15.a(2, presetsData);
        }
      }, _callee15);
    }))();
  }
}
class KeyboardShortcutsTable extends BasePresetsTable {
  constructor() {
    super(LocalDb.TABLE_KEYBOARD_SHORTCUTS);
    _defineProperty(this, "LOG_TAG", "KeyboardShortcutsTable");
    _defineProperty(this, "TABLE_PRESETS", LocalDb.TABLE_KEYBOARD_SHORTCUTS);
    _defineProperty(this, "DEFAULT_PRESETS", {
      [-1]: {
        id: -1,
        name: t("standard"),
        data: {
          mapping: {
            "mkb.toggle": {
              code: "F8"
            },
            "stream.screenshot.capture": {
              code: "Slash"
            }
          }
        }
      }
    });
    _defineProperty(this, "BLANK_PRESET_DATA", {
      mapping: {}
    });
    _defineProperty(this, "DEFAULT_PRESET_ID", -1);
    BxLogger.info(this.LOG_TAG, "constructor()");
  }
}
_KeyboardShortcutsTable = KeyboardShortcutsTable;
_defineProperty(KeyboardShortcutsTable, "instance", void 0);
_defineProperty(KeyboardShortcutsTable, "getInstance", () => {
  var _KeyboardShortcutsTab;
  return (_KeyboardShortcutsTab = _KeyboardShortcutsTable.instance) !== null && _KeyboardShortcutsTab !== void 0 ? _KeyboardShortcutsTab : _KeyboardShortcutsTable.instance = new _KeyboardShortcutsTable();
});
class MkbMappingPresetsTable extends BasePresetsTable {
  constructor() {
    super(LocalDb.TABLE_VIRTUAL_CONTROLLERS);
    _defineProperty(this, "LOG_TAG", "MkbMappingPresetsTable");
    _defineProperty(this, "TABLE_PRESETS", LocalDb.TABLE_VIRTUAL_CONTROLLERS);
    _defineProperty(this, "DEFAULT_PRESETS", {
      [-1]: {
        id: -1,
        name: t("standard"),
        data: {
          mapping: {
            16: ["Backquote"],
            12: ["ArrowUp", "Digit1"],
            13: ["ArrowDown", "Digit2"],
            14: ["ArrowLeft", "Digit3"],
            15: ["ArrowRight", "Digit4"],
            100: ["KeyW"],
            101: ["KeyS"],
            102: ["KeyA"],
            103: ["KeyD"],
            200: ["KeyU"],
            201: ["KeyJ"],
            202: ["KeyH"],
            203: ["KeyK"],
            0: ["Space", "KeyE"],
            2: ["KeyR"],
            1: ["KeyC", "Backspace"],
            3: ["KeyV"],
            9: ["Enter"],
            8: ["Tab"],
            4: ["KeyQ"],
            5: ["KeyF"],
            7: ["Mouse0"],
            6: ["Mouse2"],
            10: ["KeyX"],
            11: ["KeyZ"]
          },
          mouse: {
            mapTo: 2,
            sensitivityX: 100,
            sensitivityY: 100,
            deadzoneCounterweight: 20
          }
        }
      },
      [-2]: {
        id: -2,
        name: "Shooter",
        data: {
          mapping: {
            16: ["Backquote"],
            12: ["ArrowUp"],
            13: ["ArrowDown"],
            14: ["ArrowLeft"],
            15: ["ArrowRight"],
            100: ["KeyW"],
            101: ["KeyS"],
            102: ["KeyA"],
            103: ["KeyD"],
            200: ["KeyI"],
            201: ["KeyK"],
            202: ["KeyJ"],
            203: ["KeyL"],
            0: ["Space", "KeyE"],
            2: ["KeyR"],
            1: ["ControlLeft", "Backspace"],
            3: ["KeyV"],
            9: ["Enter"],
            8: ["Tab"],
            4: ["KeyC", "KeyG"],
            5: ["KeyQ"],
            7: ["Mouse0"],
            6: ["Mouse2"],
            10: ["ShiftLeft"],
            11: ["KeyF"]
          },
          mouse: {
            mapTo: 2,
            sensitivityX: 100,
            sensitivityY: 100,
            deadzoneCounterweight: 20
          }
        }
      }
    });
    _defineProperty(this, "BLANK_PRESET_DATA", {
      mapping: {},
      mouse: {
        mapTo: 2,
        sensitivityX: 100,
        sensitivityY: 100,
        deadzoneCounterweight: 20
      }
    });
    _defineProperty(this, "DEFAULT_PRESET_ID", -1);
    BxLogger.info(this.LOG_TAG, "constructor()");
  }
}
_MkbMappingPresetsTable = MkbMappingPresetsTable;
_defineProperty(MkbMappingPresetsTable, "instance", void 0);
_defineProperty(MkbMappingPresetsTable, "getInstance", () => {
  var _MkbMappingPresetsTab;
  return (_MkbMappingPresetsTab = _MkbMappingPresetsTable.instance) !== null && _MkbMappingPresetsTab !== void 0 ? _MkbMappingPresetsTab : _MkbMappingPresetsTable.instance = new _MkbMappingPresetsTable();
});
var BxIcon = {
  BETTER_XCLOUD: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='none' fill-rule='evenodd' viewBox='0 0 32 32'><clipPath id='svg-bx-logo'><path d='M0 0h32v32H0z'/></clipPath><g clip-path='url(#svg-bx-logo)'><path d='M19.959 18.286l3.959 2.285-3.959 2.286V32L16 29.714v-9.143l3.959-2.285zM16 16V6.857l3.959-2.286 3.959 2.286-3.959 2.286v9.143L16 16zm-3.959-2.286L16 16l-3.959 2.286v9.143l-3.959-2.286V16l3.959-2.286zM8.082 2.286L12.041 0 16 2.286l-3.959 2.285v9.143l-3.959-2.285V2.286zm8.846 19.535c-.171-.098-.309-.018-.309.179s.138.437.309.536.309.018.309-.179-.138-.437-.309-.536zm0-13.714c-.171-.098-.309-.018-.309.179s.138.437.309.535.309.019.309-.178-.138-.437-.309-.536zM9.01 17.25c-.171-.099-.309-.019-.309.179s.138.437.309.535.309.019.309-.178-.138-.437-.309-.536zm0-13.714c-.171-.099-.309-.019-.309.178s.138.437.309.536.309.019.309-.179-.138-.437-.309-.535z' fill='#fff'/></g></svg>",
  TRUE_ACHIEVEMENTS: "<svg xmlns='http://www.w3.org/2000/svg' fill='#fff' stroke='nons' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M2.497 14.127c.781-6.01 5.542-10.849 11.551-11.708V0C6.634.858.858 6.712 0 14.127h2.497zM17.952 2.419V0C25.366.858 31.142 6.712 32 14.127h-2.497c-.781-6.01-5.542-10.849-11.551-11.708zM2.497 17.873c.781 6.01 5.542 10.849 11.551 11.708V32C6.634 31.142.858 25.288 0 17.873h2.497zm27.006 0H32C31.142 25.288 25.366 31.142 17.952 32v-2.419c6.009-.859 10.77-5.698 11.551-11.708zm-19.2-4.527h2.028a.702.702 0 1 0 0-1.404h-2.107a1.37 1.37 0 0 1-1.326-1.327V9.21a.7.7 0 0 0-.703-.703c-.387 0-.703.316-.703.7v1.408c.079 1.483 1.25 2.731 2.811 2.731zm2.809 7.337h-2.888a1.37 1.37 0 0 1-1.326-1.327v-4.917c0-.387-.316-.703-.7-.703a.7.7 0 0 0-.706.703v4.917a2.77 2.77 0 0 0 2.732 2.732h2.81c.387 0 .702-.316.702-.7.078-.393-.234-.705-.624-.705zM25.6 19.2a.7.7 0 0 0-.702-.702c-.387 0-.703.316-.703.699v.081c0 .702-.546 1.326-1.248 1.326H19.98c-.702-.078-1.248-.624-1.248-1.326v-.312c0-.78.624-1.327 1.326-1.327h2.811a2.77 2.77 0 0 0 2.731-2.732v-.312a2.68 2.68 0 0 0-2.576-2.732h-4.76a.702.702 0 1 0 0 1.405h4.526a1.37 1.37 0 0 1 1.327 1.327v.234c0 .781-.624 1.327-1.327 1.327h-2.81a2.77 2.77 0 0 0-2.731 2.732v.312a2.77 2.77 0 0 0 2.731 2.732h2.967a2.74 2.74 0 0 0 2.575-2.732s.078.078.078 0z'/></svg>",
  STREAM_SETTINGS: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><g transform='matrix(.142357 0 0 .142357 -2.22021 -2.22164)' fill='none' stroke='#fff' stroke-width='16'><circle cx='128' cy='128' r='40'/><path d='M130.05 206.11h-4L94 224c-12.477-4.197-24.049-10.711-34.11-19.2l-.12-36c-.71-1.12-1.38-2.25-2-3.41L25.9 147.24a99.16 99.16 0 0 1 0-38.46l31.84-18.1c.65-1.15 1.32-2.29 2-3.41l.16-36C69.951 42.757 81.521 36.218 94 32l32 17.89h4L162 32c12.477 4.197 24.049 10.711 34.11 19.2l.12 36c.71 1.12 1.38 2.25 2 3.41l31.85 18.14a99.16 99.16 0 0 1 0 38.46l-31.84 18.1c-.65 1.15-1.32 2.29-2 3.41l-.16 36A104.59 104.59 0 0 1 162 224l-31.95-17.89z'/></g></svg>",
  STREAM_STATS: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M1.181 24.55v-3.259c0-8.19 6.576-14.952 14.767-14.98H16c8.13 0 14.819 6.69 14.819 14.819v3.42c0 .625-.515 1.14-1.14 1.14H2.321c-.625 0-1.14-.515-1.14-1.14z'/><path d='M16 6.311v4.56M12.58 25.69l9.12-12.54m4.559 5.7h4.386m-29.266 0H5.74'/></svg>",
  CLOSE: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M29.928,2.072L2.072,29.928'/><path d='M29.928,29.928L2.072,2.072'/></svg>",
  CONTROLLER: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M19.193 12.807h3.193m-13.836 0h4.257'/><path d='M10.678 10.678v4.257'/><path d='M13.061 19.193l-5.602 6.359c-.698.698-1.646 1.09-2.633 1.09-2.044 0-3.725-1.682-3.725-3.725a3.73 3.73 0 0 1 .056-.646l2.177-11.194a6.94 6.94 0 0 1 6.799-5.721h11.722c3.795 0 6.918 3.123 6.918 6.918s-3.123 6.918-6.918 6.918h-8.793z'/><path d='M18.939 19.193l5.602 6.359c.698.698 1.646 1.09 2.633 1.09 2.044 0 3.725-1.682 3.725-3.725a3.73 3.73 0 0 0-.056-.646l-2.177-11.194'/></svg>",
  CREATE_SHORTCUT: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M13.253 3.639c0-.758-.615-1.373-1.373-1.373H3.639c-.758 0-1.373.615-1.373 1.373v8.241c0 .758.615 1.373 1.373 1.373h8.241c.758 0 1.373-.615 1.373-1.373V3.639zm0 16.481c0-.758-.615-1.373-1.373-1.373H3.639c-.758 0-1.373.615-1.373 1.373v8.241c0 .758.615 1.373 1.373 1.373h8.241c.758 0 1.373-.615 1.373-1.373V20.12zm16.481 0c0-.758-.615-1.373-1.373-1.373H20.12c-.758 0-1.373.615-1.373 1.373v8.241c0 .758.615 1.373 1.373 1.373h8.241c.758 0 1.373-.615 1.373-1.373V20.12zM19.262 7.76h9.957'/><path d='M24.24 2.781v9.957'/></svg>",
  DISPLAY: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M1.238 21.119c0 1.928 1.565 3.493 3.493 3.493H27.27c1.928 0 3.493-1.565 3.493-3.493V5.961c0-1.928-1.565-3.493-3.493-3.493H4.731c-1.928 0-3.493 1.565-3.493 3.493v15.158zm19.683 8.413H11.08'/></svg>",
  EYE: "<svg xmlns='http://www.w3.org/2000/svg' fill='#fff' stroke='none ' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><clipPath id='A'><path d='M0 0h32v32H0z'/></clipPath><g clip-path='url(#A)'><path d='M31.908 15.568c-.047-.105-1.176-2.611-3.687-5.121C24.876 7.101 20.651 5.333 16 5.333S7.124 7.101 3.779 10.447c-2.511 2.51-3.646 5.02-3.687 5.121-.123.276-.123.591 0 .867.047.105 1.176 2.609 3.687 5.12 3.345 3.344 7.57 5.112 12.221 5.112s8.876-1.768 12.221-5.112c2.511-2.511 3.64-5.015 3.687-5.12.123-.276.123-.591 0-.867zM16 24.533c-4.104 0-7.689-1.492-10.657-4.433-1.218-1.211-2.254-2.592-3.076-4.1.822-1.508 1.858-2.889 3.076-4.1C8.311 8.959 11.896 7.467 16 7.467s7.689 1.492 10.657 4.433c1.221 1.211 2.259 2.592 3.083 4.1-.961 1.795-5.149 8.533-13.74 8.533zM16 9.6c-3.511 0-6.4 2.889-6.4 6.4s2.889 6.4 6.4 6.4 6.4-2.889 6.4-6.4A6.44 6.44 0 0 0 16 9.6zm0 10.667A4.29 4.29 0 0 1 11.733 16 4.29 4.29 0 0 1 16 11.733 4.29 4.29 0 0 1 20.267 16 4.29 4.29 0 0 1 16 20.267z' fill-rule='nonzero'/></g></svg>",
  EYE_SLASH: "<svg xmlns='http://www.w3.org/2000/svg' fill='#fff' stroke='none ' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><clipPath id='A'><path d='M0 0h32v32H0z'/></clipPath><g clip-path='url(#A)'><path d='M6.123 3.549a1.07 1.07 0 0 0-.798-.359c-.585 0-1.067.482-1.067 1.067 0 .27.102.53.286.727l2.565 2.823C2.267 10.779.184 15.36.092 15.568c-.123.276-.123.591 0 .867.047.105 1.176 2.609 3.687 5.12 3.345 3.344 7.57 5.112 12.221 5.112a16.97 16.97 0 0 0 6.943-1.444l2.933 3.228c.202.228.493.359.798.359.585 0 1.067-.482 1.067-1.067a1.07 1.07 0 0 0-.286-.727L6.123 3.549zm6.31 10.112l5.556 6.114c-.612.322-1.294.49-1.986.49a4.29 4.29 0 0 1-4.267-4.266c0-.831.242-1.643.697-2.338zM16 24.533c-4.104 0-7.689-1.492-10.657-4.433A17.73 17.73 0 0 1 2.267 16c.625-1.172 2.621-4.452 6.313-6.584l2.4 2.633c-.878 1.125-1.356 2.512-1.356 3.939 0 3.511 2.89 6.4 6.4 6.4 1.221 0 2.416-.349 3.444-1.005l1.964 2.16a14.92 14.92 0 0 1-5.432.99zm.8-12.724a1.07 1.07 0 0 1-.867-1.048c0-.585.482-1.067 1.067-1.067a1.12 1.12 0 0 1 .2.019c2.784.54 4.896 2.863 5.169 5.686a1.07 1.07 0 0 1-.962 1.161c-.034.002-.067.002-.1 0a1.07 1.07 0 0 1-1.067-.968 4.29 4.29 0 0 0-3.44-3.783zm15.104 4.626c-.056.125-1.407 3.116-4.448 5.84a1.07 1.07 0 0 1-.724.283c-.585 0-1.067-.482-1.067-1.067a1.07 1.07 0 0 1 .368-.806A17.7 17.7 0 0 0 29.74 16a17.73 17.73 0 0 0-3.083-4.103C23.689 8.959 20.104 7.467 16 7.467a15.82 15.82 0 0 0-2.581.209 1.06 1.06 0 0 1-.186.016 1.07 1.07 0 0 1-1.067-1.066 1.07 1.07 0 0 1 .901-1.054A17.89 17.89 0 0 1 16 5.333c4.651 0 8.876 1.768 12.221 5.114 2.511 2.51 3.64 5.016 3.687 5.121.123.276.123.591 0 .867h-.004z' fill-rule='nonzero'/></g></svg>",
  HOME: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M12.217 30.503V20.414h7.567v10.089h10.089V15.37a1.26 1.26 0 0 0-.369-.892L16.892 1.867a1.26 1.26 0 0 0-1.784 0L2.497 14.478a1.26 1.26 0 0 0-.369.892v15.133h10.089z'/></svg>",
  LOCAL_CO_OP: "<svg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 32 32' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round'><g><path d='M24.272 11.165h-3.294l-3.14 3.564c-.391.391-.922.611-1.476.611a2.1 2.1 0 0 1-2.087-2.088 2.09 2.09 0 0 1 .031-.362l1.22-6.274a3.89 3.89 0 0 1 3.81-3.206h6.57c1.834 0 3.439 1.573 3.833 3.295l1.205 6.185a2.09 2.09 0 0 1 .031.362 2.1 2.1 0 0 1-2.087 2.088c-.554 0-1.085-.22-1.476-.611l-3.14-3.564' fill='none' stroke='#fff' stroke-width='2'/><circle cx='22.625' cy='5.874' r='.879'/><path d='M11.022 24.415H7.728l-3.14 3.564c-.391.391-.922.611-1.476.611a2.1 2.1 0 0 1-2.087-2.088 2.09 2.09 0 0 1 .031-.362l1.22-6.274a3.89 3.89 0 0 1 3.81-3.206h6.57c1.834 0 3.439 1.573 3.833 3.295l1.205 6.185a2.09 2.09 0 0 1 .031.362 2.1 2.1 0 0 1-2.087 2.088c-.554 0-1.085-.22-1.476-.611l-3.14-3.564' fill='none' stroke='#fff' stroke-width='2'/><circle cx='9.375' cy='19.124' r='.879'/></g></svg>",
  NATIVE_MKB: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><g stroke-width='2.1'><path d='m15.817 6h-10.604c-2.215 0-4.013 1.798-4.013 4.013v12.213c0 2.215 1.798 4.013 4.013 4.013h11.21'/><path d='m5.698 20.617h1.124m-1.124-4.517h7.9m-7.881-4.5h7.9m-2.3 9h2.2'/></g><g stroke-width='2.13'><path d='m30.805 13.1c0-3.919-3.181-7.1-7.1-7.1s-7.1 3.181-7.1 7.1v6.4c0 3.919 3.182 7.1 7.1 7.1s7.1-3.181 7.1-7.1z'/><path d='m23.705 14.715v-4.753'/></g></svg>",
  NEW: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' viewBox='0 0 32 32'><path d='M26.875 30.5H5.125c-.663 0-1.208-.545-1.208-1.208V2.708c0-.663.545-1.208 1.208-1.208h14.5l8.458 8.458v19.333c0 .663-.545 1.208-1.208 1.208z'/><path d='M19.625 1.5v8.458h8.458m-15.708 9.667h7.25'/><path d='M16 16v7.25'/></svg>",
  MANAGE: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='3' viewBox='0 0 32 32'><path d='M10.417 30.271H2.97a1.25 1.25 0 0 1-1.241-1.241v-6.933c.001-.329.131-.644.363-.877L21.223 2.09c.481-.481 1.273-.481 1.754 0l6.933 6.928a1.25 1.25 0 0 1 0 1.755L10.417 30.271z'/><path d='M29.032 30.271H10.417m6.205-23.58l8.687 8.687'/></svg>",
  COPY: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' viewBox='0 0 32 32'><path d='M1.498 6.772h23.73v23.73H1.498zm5.274-5.274h23.73v23.73'/></svg>",
  TRASH: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' viewBox='0 0 32 32'><path d='M29.5 6.182h-27m9.818 7.363v9.818m7.364-9.818v9.818'/><path d='M27.045 6.182V29.5c0 .673-.554 1.227-1.227 1.227H6.182c-.673 0-1.227-.554-1.227-1.227V6.182m17.181 0V3.727a2.47 2.47 0 0 0-2.455-2.455h-7.364a2.47 2.47 0 0 0-2.455 2.455v2.455'/></svg>",
  CURSOR_TEXT: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' viewBox='0 0 32 32'><path d='M16 7.3a5.83 5.83 0 0 1 5.8-5.8h2.9m0 29h-2.9a5.83 5.83 0 0 1-5.8-5.8'/><path d='M7.3 30.5h2.9a5.83 5.83 0 0 0 5.8-5.8V7.3a5.83 5.83 0 0 0-5.8-5.8H7.3'/><path d='M11.65 16h8.7'/></svg>",
  POWER: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M16 2.445v12.91m7.746-11.619C27.631 6.27 30.2 10.37 30.2 15.355c0 7.79-6.41 14.2-14.2 14.2s-14.2-6.41-14.2-14.2c0-4.985 2.569-9.085 6.454-11.619'/></svg>",
  QUESTION: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' viewBox='0 0 32 32'><g transform='matrix(.256867 0 0 .256867 -16.878964 -18.049342)'><circle cx='128' cy='180' r='12' fill='#fff'/><path d='M128 144v-8c17.67 0 32-12.54 32-28s-14.33-28-32-28-32 12.54-32 28v4' fill='none' stroke='#fff' stroke-width='16'/></g></svg>",
  REFRESH: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M23.247 12.377h7.247V5.13'/><path d='M23.911 25.663a13.29 13.29 0 0 1-9.119 3.623C7.504 29.286 1.506 23.289 1.506 16S7.504 2.713 14.792 2.713a13.29 13.29 0 0 1 9.395 3.891l6.307 5.772'/></svg>",
  REMOTE_PLAY: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' viewBox='0 0 32 32'><g transform='matrix(.492308 0 0 .581818 -14.7692 -11.6364)'><clipPath id='A'><path d='M30 20h65v55H30z'/></clipPath><g clip-path='url(#A)'><g transform='matrix(.395211 0 0 .334409 11.913 7.01124)'><g transform='matrix(.555556 0 0 .555556 57.8889 -20.2417)' fill='none' stroke='#fff' stroke-width='13.88'><path d='M200 140.564c-42.045-33.285-101.955-33.285-144 0M168 165c-23.783-17.3-56.217-17.3-80 0'/></g><g transform='matrix(-.555556 0 0 -.555556 200.111 262.393)'><g transform='matrix(1 0 0 1 0 11.5642)'><path d='M200 129c-17.342-13.728-37.723-21.795-58.636-24.198C111.574 101.378 80.703 109.444 56 129' fill='none' stroke='#fff' stroke-width='13.88'/></g><path d='M168 165c-23.783-17.3-56.217-17.3-80 0' fill='none' stroke='#fff' stroke-width='13.88'/></g><g transform='matrix(.75 0 0 .75 32 32)'><path d='M24 72h208v93.881H24z' fill='none' stroke='#fff' stroke-linejoin='miter' stroke-width='9.485'/><circle cx='188' cy='128' r='12' stroke-width='10' transform='matrix(.708333 0 0 .708333 71.8333 12.8333)'/><path d='M24.358 103.5h110' fill='none' stroke='#fff' stroke-linecap='butt' stroke-width='10.282'/></g></g></g></g></svg>",
  CARET_LEFT: "<svg xmlns='http://www.w3.org/2000/svg' width='100%' stroke='#fff' fill='#fff' height='100%' viewBox='0 0 32 32' fill-rule='evenodd' stroke-linejoin='round' stroke-miterlimit='2'><path d='M6.755 1.924l-6 13.649c-.119.27-.119.578 0 .849l6 13.649c.234.533.857.775 1.389.541s.775-.857.541-1.389L2.871 15.997 8.685 2.773c.234-.533-.008-1.155-.541-1.389s-1.155.008-1.389.541z'/></svg>",
  CARET_RIGHT: "<svg xmlns='http://www.w3.org/2000/svg' width='100%' stroke='#fff' fill='#fff' height='100%' viewBox='0 0 32 32' fill-rule='evenodd' stroke-linejoin='round' stroke-miterlimit='2'><path d='M2.685 1.924l6 13.649c.119.27.119.578 0 .849l-6 13.649c-.234.533-.857.775-1.389.541s-.775-.857-.541-1.389l5.813-13.225L.755 2.773c-.234-.533.008-1.155.541-1.389s1.155.008 1.389.541z'/></svg>",
  SCREENSHOT: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><g transform='matrix(.150985 0 0 .150985 -3.32603 -2.72209)' fill='none' stroke='#fff' stroke-width='16'><path d='M208 208H48c-8.777 0-16-7.223-16-16V80c0-8.777 7.223-16 16-16h32l16-24h64l16 24h32c8.777 0 16 7.223 16 16v112c0 8.777-7.223 16-16 16z'/><circle cx='128' cy='132' r='36'/></g></svg>",
  SPEAKER_MUTED: "<svg xmlns='http://www.w3.org/2000/svg' fill='#fff' stroke='none' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M5.462 3.4c-.205-.23-.499-.363-.808-.363-.592 0-1.079.488-1.079 1.08a1.08 1.08 0 0 0 .289.736l4.247 4.672H2.504a2.17 2.17 0 0 0-2.16 2.16v8.637a2.17 2.17 0 0 0 2.16 2.16h6.107l9.426 7.33a1.08 1.08 0 0 0 .662.227c.592 0 1.08-.487 1.08-1.079v-6.601l5.679 6.247a1.08 1.08 0 0 0 .808.363c.592 0 1.08-.487 1.08-1.079a1.08 1.08 0 0 0-.29-.736L5.462 3.4zm-2.958 8.285h5.398v8.637H2.504v-8.637zM17.62 26.752l-7.558-5.878V11.67l7.558 8.313v6.769zm5.668-8.607c1.072-1.218 1.072-3.063 0-4.281a1.08 1.08 0 0 1-.293-.74c0-.592.487-1.079 1.079-1.079a1.08 1.08 0 0 1 .834.393 5.42 5.42 0 0 1 0 7.137 1.08 1.08 0 0 1-.81.365c-.593 0-1.08-.488-1.08-1.08 0-.263.096-.517.27-.715zM12.469 7.888c-.147-.19-.228-.423-.228-.663a1.08 1.08 0 0 1 .417-.853l5.379-4.184a1.08 1.08 0 0 1 .662-.227c.593 0 1.08.488 1.08 1.08v10.105c0 .593-.487 1.08-1.08 1.08s-1.079-.487-1.079-1.08V5.255l-3.636 2.834c-.469.362-1.153.273-1.515-.196v-.005zm19.187 8.115a10.79 10.79 0 0 1-2.749 7.199 1.08 1.08 0 0 1-.793.347c-.593 0-1.08-.487-1.08-1.079 0-.26.094-.511.264-.708 2.918-3.262 2.918-8.253 0-11.516-.184-.2-.287-.461-.287-.733 0-.592.487-1.08 1.08-1.08a1.08 1.08 0 0 1 .816.373 10.78 10.78 0 0 1 2.749 7.197z' fill-rule='nonzero'/></svg>",
  TOUCH_CONTROL_ENABLE: "<svg xmlns='http://www.w3.org/2000/svg' fill='#fff' viewBox='0 0 32 32' fill-rule='evenodd' stroke-linejoin='round' stroke-miterlimit='2'><path d='M30.021 9.448a.89.89 0 0 0-.889-.889H2.909a.89.89 0 0 0-.889.889v13.146a.89.89 0 0 0 .889.888h26.223a.89.89 0 0 0 .889-.888V9.448z' fill='none' stroke='#fff' stroke-width='2.083'/><path d='M8.147 11.981l-.053-.001-.054.001c-.55.028-.988.483-.988 1.04v6c0 .575.467 1.042 1.042 1.042l.053-.001c.55-.028.988-.484.988-1.04v-6a1.04 1.04 0 0 0-.988-1.04z'/><path d='M11.147 14.981l-.054-.001h-6a1.04 1.04 0 1 0 0 2.083h6c.575 0 1.042-.467 1.042-1.042a1.04 1.04 0 0 0-.988-1.04z'/><circle cx='25.345' cy='18.582' r='2.561' fill='none' stroke='#fff' stroke-width='1.78' transform='matrix(1.17131 0 0 1.17131 -5.74235 -5.74456)'/></svg>",
  TOUCH_CONTROL_DISABLE: "<svg xmlns='http://www.w3.org/2000/svg' fill='#fff' viewBox='0 0 32 32' fill-rule='evenodd' stroke-linejoin='round' stroke-miterlimit='2'><g fill='none' stroke='#fff'><path d='M6.021 5.021l20 22' stroke-width='2'/><path d='M8.735 8.559H2.909a.89.89 0 0 0-.889.889v13.146a.89.89 0 0 0 .889.888h19.34m4.289 0h2.594a.89.89 0 0 0 .889-.888V9.448a.89.89 0 0 0-.889-.889H12.971' stroke-miterlimit='1.5' stroke-width='2.083'/></g><path d='M8.147 11.981l-.053-.001-.054.001c-.55.028-.988.483-.988 1.04v6c0 .575.467 1.042 1.042 1.042l.053-.001c.55-.028.988-.484.988-1.04v-6a1.04 1.04 0 0 0-.988-1.04z'/><path d='M11.147 14.981l-.054-.001h-6a1.04 1.04 0 1 0 0 2.083h6c.575 0 1.042-.467 1.042-1.042a1.04 1.04 0 0 0-.988-1.04z'/><circle cx='25.345' cy='18.582' r='2.561' fill='none' stroke='#fff' stroke-width='1.78' transform='matrix(1.17131 0 0 1.17131 -5.74235 -5.74456)'/></svg>",
  MICROPHONE: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M21.368 6.875A5.37 5.37 0 0 0 16 1.507a5.37 5.37 0 0 0-5.368 5.368v8.588A5.37 5.37 0 0 0 16 20.831a5.37 5.37 0 0 0 5.368-5.368V6.875zM16 25.125v5.368m9.662-15.03c0 5.3-4.362 9.662-9.662 9.662s-9.662-4.362-9.662-9.662'/></svg>",
  MICROPHONE_MUTED: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M16 25.125v5.368M5.265 4.728l21.471 23.618m-4.789-5.267c-1.698 1.326-3.793 2.047-5.947 2.047-5.3 0-9.662-4.362-9.662-9.662'/><path d='M25.662 15.463a9.62 9.62 0 0 1-.978 4.242m-5.64.187c-.895.616-1.957.943-3.043.939-2.945 0-5.368-2.423-5.368-5.368v-4.831m.442-5.896A5.38 5.38 0 0 1 16 1.507c2.945 0 5.368 2.423 5.368 5.368v8.588c0 .188-.01.375-.03.562'/></svg>",
  BATTERY: "<svg xmlns='http://www.w3.org/2000/svg' fill='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' stroke-miterlimit='2' viewBox='0 0 32 32'><path d='M24.774 6.71H3.097C1.398 6.71 0 8.108 0 9.806v12.387c0 1.699 1.398 3.097 3.097 3.097h21.677c1.699 0 3.097-1.398 3.097-3.097V9.806c0-1.699-1.398-3.097-3.097-3.097zm1.032 15.484a1.04 1.04 0 0 1-1.032 1.032H3.097a1.04 1.04 0 0 1-1.032-1.032V9.806a1.04 1.04 0 0 1 1.032-1.032h21.677a1.04 1.04 0 0 1 1.032 1.032v12.387zm-2.065-10.323v8.258a1.04 1.04 0 0 1-1.032 1.032H5.161a1.04 1.04 0 0 1-1.032-1.032v-8.258a1.04 1.04 0 0 1 1.032-1.032H22.71a1.04 1.04 0 0 1 1.032 1.032zm8.258 0v8.258a1.04 1.04 0 0 1-1.032 1.032 1.04 1.04 0 0 1-1.032-1.032v-8.258a1.04 1.04 0 0 1 1.032-1.032A1.04 1.04 0 0 1 32 11.871z' fill-rule='nonzero'/></svg>",
  PLAYTIME: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><g transform='matrix(.150026 0 0 .150026 -3.20332 -3.20332)' fill='none' stroke='#fff' stroke-width='16'><circle cx='128' cy='128' r='96'/><path d='M128 72v56h56'/></g></svg>",
  SERVER: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M9.773 16c0-5.694 4.685-10.379 10.379-10.379S30.53 10.306 30.53 16s-4.685 10.379-10.379 10.379H8.735c-3.982-.005-7.256-3.283-7.256-7.265s3.28-7.265 7.265-7.265c.606 0 1.21.076 1.797.226' fill='none' stroke='#fff' stroke-width='2.076'/></svg>",
  DOWNLOAD: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M16 19.955V1.5m14.5 18.455v9.227c0 .723-.595 1.318-1.318 1.318H2.818c-.723 0-1.318-.595-1.318-1.318v-9.227'/><path d='M22.591 13.364L16 19.955l-6.591-6.591'/></svg>",
  UPLOAD: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M16 19.905V1.682m14.318 18.223v9.112a1.31 1.31 0 0 1-1.302 1.302H2.983a1.31 1.31 0 0 1-1.302-1.302v-9.112'/><path d='M9.492 8.19L16 1.682l6.508 6.508'/></svg>",
  AUDIO: "<svg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='#fff' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 32 32'><path d='M8.964 21.417h-6.5a1.09 1.09 0 0 1-1.083-1.083v-8.667a1.09 1.09 0 0 1 1.083-1.083h6.5L18.714 3v26l-9.75-7.583z'/><path d='M8.964 10.583v10.833m15.167-8.28a4.35 4.35 0 0 1 0 5.728M28.149 9.5a9.79 9.79 0 0 1 0 13'/></svg>"
};
class GameSettingsStorage extends BaseSettingsStorage {
  constructor(id) {
    super(`${"BetterXcloud.Stream"}.${id}`, StreamSettingsStorage.DEFINITIONS);
  }
  isEmpty() {
    return Object.keys(this.settings).length === 0;
  }
}
class ControllerCustomizationsTable extends BasePresetsTable {
  constructor() {
    super(...arguments);
    _defineProperty(this, "TABLE_PRESETS", LocalDb.TABLE_CONTROLLER_CUSTOMIZATIONS);
    _defineProperty(this, "DEFAULT_PRESETS", {
      [-1]: {
        id: -1,
        name: "ABXY â‡„ BAYX",
        data: {
          mapping: {
            0: 1,
            1: 0,
            2: 3,
            3: 2
          },
          settings: {
            leftStickDeadzone: [0, 100],
            rightStickDeadzone: [0, 100],
            leftTriggerRange: [0, 100],
            rightTriggerRange: [0, 100],
            vibrationIntensity: 100
          }
        }
      }
    });
    _defineProperty(this, "BLANK_PRESET_DATA", {
      mapping: {},
      settings: {
        leftTriggerRange: [0, 100],
        rightTriggerRange: [0, 100],
        leftStickDeadzone: [0, 100],
        rightStickDeadzone: [0, 100],
        vibrationIntensity: 100
      }
    });
    _defineProperty(this, "DEFAULT_PRESET_ID", 0);
  }
}
_ControllerCustomizationsTable = ControllerCustomizationsTable;
_defineProperty(ControllerCustomizationsTable, "instance", void 0);
_defineProperty(ControllerCustomizationsTable, "getInstance", () => {
  var _ControllerCustomizat;
  return (_ControllerCustomizat = _ControllerCustomizationsTable.instance) !== null && _ControllerCustomizat !== void 0 ? _ControllerCustomizat : _ControllerCustomizationsTable.instance = new _ControllerCustomizationsTable(LocalDb.TABLE_CONTROLLER_CUSTOMIZATIONS);
});
class ControllerShortcutsTable extends BasePresetsTable {
  constructor() {
    super(LocalDb.TABLE_CONTROLLER_SHORTCUTS);
    _defineProperty(this, "LOG_TAG", "ControllerShortcutsTable");
    _defineProperty(this, "TABLE_PRESETS", LocalDb.TABLE_CONTROLLER_SHORTCUTS);
    _defineProperty(this, "DEFAULT_PRESETS", {
      [-1]: {
        id: -1,
        name: "Type A",
        data: {
          mapping: {
            3: AppInterface ? "device.volume.inc" : "stream.volume.inc",
            0: AppInterface ? "device.volume.dec" : "stream.volume.dec",
            2: "stream.stats.toggle",
            1: AppInterface ? "device.sound.toggle" : "stream.sound.toggle",
            5: "stream.screenshot.capture",
            9: "stream.menu.show"
          }
        }
      },
      [-2]: {
        id: -2,
        name: "Type B",
        data: {
          mapping: {
            12: AppInterface ? "device.volume.inc" : "stream.volume.inc",
            13: AppInterface ? "device.volume.dec" : "stream.volume.dec",
            15: "stream.stats.toggle",
            14: AppInterface ? "device.sound.toggle" : "stream.sound.toggle",
            4: "stream.screenshot.capture",
            8: "stream.menu.show"
          }
        }
      }
    });
    _defineProperty(this, "BLANK_PRESET_DATA", {
      mapping: {}
    });
    _defineProperty(this, "DEFAULT_PRESET_ID", -1);
    BxLogger.info(this.LOG_TAG, "constructor()");
  }
}
_ControllerShortcutsTable = ControllerShortcutsTable;
_defineProperty(ControllerShortcutsTable, "instance", void 0);
_defineProperty(ControllerShortcutsTable, "getInstance", () => {
  var _ControllerShortcutsT;
  return (_ControllerShortcutsT = _ControllerShortcutsTable.instance) !== null && _ControllerShortcutsT !== void 0 ? _ControllerShortcutsT : _ControllerShortcutsTable.instance = new _ControllerShortcutsTable();
});
class BaseStreamPlayer {
  constructor(playerType, elementType, $video, logTag) {
    _defineProperty(this, "logTag", void 0);
    _defineProperty(this, "playerType", void 0);
    _defineProperty(this, "elementType", void 0);
    _defineProperty(this, "$video", void 0);
    _defineProperty(this, "options", {
      processing: "usm",
      sharpness: 0,
      brightness: 1,
      contrast: 1,
      saturation: 1
    });
    _defineProperty(this, "isStopped", !1);
    this.playerType = playerType, this.elementType = elementType, this.$video = $video, this.logTag = logTag;
  }
  init() {
    BxLogger.info(this.logTag, "Initialize");
  }
  updateOptions(newOptions) {
    var refresh = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    this.options = Object.assign(this.options, newOptions), refresh && this.refreshPlayer();
  }
}
class BaseCanvasPlayer extends BaseStreamPlayer {
  constructor(playerType, $video, logTag) {
    super(playerType, "canvas", $video, logTag);
    _defineProperty(this, "$canvas", void 0);
    _defineProperty(this, "targetFps", 60);
    _defineProperty(this, "frameInterval", 0);
    _defineProperty(this, "lastFrameTime", 0);
    _defineProperty(this, "animFrameId", null);
    _defineProperty(this, "frameCallback", void 0);
    _defineProperty(this, "boundDrawFrame", void 0);
    var $canvas = document.createElement("canvas");
    $canvas.width = $video.videoWidth, $canvas.height = $video.videoHeight, this.$canvas = $canvas, $video.insertAdjacentElement("afterend", this.$canvas);
    var frameCallback;
    if ("requestVideoFrameCallback" in HTMLVideoElement.prototype) {
      var $video2 = this.$video;
      frameCallback = $video2.requestVideoFrameCallback.bind($video2);
    } else frameCallback = window.requestAnimationFrame.bind(window);
    this.frameCallback = frameCallback, this.boundDrawFrame = this.drawFrame.bind(this);
  }
  init() {
    var _superprop_getInit = () => super.init,
      _this14 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.n) {
          case 0:
            _superprop_getInit().call(_this14);
            _context16.n = 1;
            return _this14.setupShaders();
          case 1:
            _this14.setupRendering();
          case 2:
            return _context16.a(2);
        }
      }, _callee16);
    }))();
  }
  setTargetFps(target) {
    this.targetFps = target, this.lastFrameTime = 0, this.frameInterval = target ? Math.floor(1000 / target) : 0;
  }
  getCanvas() {
    return this.$canvas;
  }
  destroy() {
    if (BxLogger.info(this.logTag, "Destroy"), this.isStopped = !0, this.animFrameId) {
      if ("requestVideoFrameCallback" in HTMLVideoElement.prototype) this.$video.cancelVideoFrameCallback(this.animFrameId);else cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.$canvas.isConnected) this.$canvas.remove();
    this.$canvas.width = 1, this.$canvas.height = 1;
  }
  toFilterId(processing) {
    return processing === "cas" ? 2 : 1;
  }
  shouldDraw() {
    if (this.targetFps >= 60) return !0;else if (this.targetFps === 0) return !1;
    var currentTime = performance.now();
    if (currentTime - this.lastFrameTime < this.frameInterval) return !1;
    return this.lastFrameTime = currentTime, !0;
  }
  drawFrame() {
    if (this.isStopped) return;
    if (this.animFrameId = this.frameCallback(this.boundDrawFrame), !this.shouldDraw()) return;
    this.updateFrame();
  }
  setupRendering() {
    this.animFrameId = this.frameCallback(this.boundDrawFrame);
  }
}
class WebGPUPlayer extends BaseCanvasPlayer {
  static prepare() {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
      var _WebGPUPlayer$device, adapter, _t4, _t5;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.p = _context17.n) {
          case 0:
            if (!(!BX_FLAGS.EnableWebGPURenderer || !navigator.gpu)) {
              _context17.n = 1;
              break;
            }
            BxEventBus.Script.emit("webgpu.ready", {});
            return _context17.a(2);
          case 1:
            _context17.p = 1;
            _context17.n = 2;
            return navigator.gpu.requestAdapter();
          case 2:
            adapter = _context17.v;
            if (!adapter) {
              _context17.n = 4;
              break;
            }
            _t4 = WebGPUPlayer;
            _context17.n = 3;
            return adapter.requestDevice();
          case 3:
            _t4.device = _context17.v;
            (_WebGPUPlayer$device = WebGPUPlayer.device) === null || _WebGPUPlayer$device === void 0 ? void 0 : _WebGPUPlayer$device.addEventListener("uncapturederror", e => {
              console.error(e.error.message);
            });
          case 4:
            _context17.n = 6;
            break;
          case 5:
            _context17.p = 5;
            _t5 = _context17.v;
            alert(_t5);
          case 6:
            BxEventBus.Script.emit("webgpu.ready", {});
          case 7:
            return _context17.a(2);
        }
      }, _callee17, null, [[1, 5]]);
    }))();
  }
  constructor($video) {
    super("webgpu", $video, "WebGPUPlayer");
    _defineProperty(this, "context", void 0);
    _defineProperty(this, "pipeline", void 0);
    _defineProperty(this, "sampler", void 0);
    _defineProperty(this, "bindGroup", void 0);
    _defineProperty(this, "optionsUpdated", !1);
    _defineProperty(this, "paramsBuffer", void 0);
    _defineProperty(this, "vertexBuffer", void 0);
  }
  setupShaders() {
    if (this.context = this.$canvas.getContext("webgpu"), !this.context) {
      alert("Can't initiate context");
      return;
    }
    var format = navigator.gpu.getPreferredCanvasFormat();
    this.context.configure({
      device: WebGPUPlayer.device,
      format,
      alphaMode: "opaque"
    }), this.vertexBuffer = WebGPUPlayer.device.createBuffer({
      label: "vertex buffer",
      size: 24,
      usage: GPUBufferUsage.VERTEX,
      mappedAtCreation: !0
    });
    var mappedRange = this.vertexBuffer.getMappedRange();
    new Float32Array(mappedRange).set([-1, 3, -1, -1, 3, -1]), this.vertexBuffer.unmap();
    var shaderModule = WebGPUPlayer.device.createShaderModule({
      code: `struct Params {filterId: f32,sharpness: f32,brightness: f32,contrast: f32,saturation: f32,};struct VertexOutput {@builtin(position) position: vec4<f32>,@location(0) uv: vec2<f32>,};@group(0) @binding(0) var ourSampler: sampler;
@group(0) @binding(1) var ourTexture: texture_external;
@group(0) @binding(2) var<uniform> ourParams: Params;
const FILTER_UNSHARP_MASKING: f32 = 1.0;const CAS_CONTRAST_PEAK: f32 = 0.8 * -3.0 + 8.0;const LUMINOSITY_FACTOR = vec3(0.299, 0.587, 0.114);@vertex
fn vsMain(@location(0) pos: vec2<f32>) -> VertexOutput {var out: VertexOutput;out.position = vec4(pos, 0.0, 1.0);out.uv = (vec2(pos.x, 1.0 - (pos.y + 1.0)) + vec2(1.0, 1.0)) * 0.5;return out;}fn clarityBoost(coord: vec2<f32>, texSize: vec2<f32>, e: vec3<f32>) -> vec3<f32> {let texelSize = 1.0 / texSize;let a = textureSampleBaseClampToEdge(ourTexture, ourSampler, coord + texelSize * vec2(-1.0,  1.0)).rgb;let b = textureSampleBaseClampToEdge(ourTexture, ourSampler, coord + texelSize * vec2( 0.0,  1.0)).rgb;let c = textureSampleBaseClampToEdge(ourTexture, ourSampler, coord + texelSize * vec2( 1.0,  1.0)).rgb;let d = textureSampleBaseClampToEdge(ourTexture, ourSampler, coord + texelSize * vec2(-1.0,  0.0)).rgb;let f = textureSampleBaseClampToEdge(ourTexture, ourSampler, coord + texelSize * vec2( 1.0,  0.0)).rgb;let g = textureSampleBaseClampToEdge(ourTexture, ourSampler, coord + texelSize * vec2(-1.0, -1.0)).rgb;let h = textureSampleBaseClampToEdge(ourTexture, ourSampler, coord + texelSize * vec2( 0.0, -1.0)).rgb;let i = textureSampleBaseClampToEdge(ourTexture, ourSampler, coord + texelSize * vec2( 1.0, -1.0)).rgb;if ourParams.filterId == FILTER_UNSHARP_MASKING {let gaussianBlur = (a + c + g + i) * 1.0 + (b + d + f + h) * 2.0 + e * 4.0;let blurred = gaussianBlur / 16.0;return e + (e - blurred) * (ourParams.sharpness / 3.0);}let minRgb = min(min(min(d, e), min(f, b)), h) + min(min(a, c), min(g, i));let maxRgb = max(max(max(d, e), max(f, b)), h) + max(max(a, c), max(g, i));let reciprocalMaxRgb = 1.0 / maxRgb;var amplifyRgb = clamp(min(minRgb, 2.0 - maxRgb) * reciprocalMaxRgb, vec3(0.0), vec3(1.0));amplifyRgb = 1.0 / sqrt(amplifyRgb);let weightRgb = -(1.0 / (amplifyRgb * CAS_CONTRAST_PEAK));let reciprocalWeightRgb = 1.0 / (4.0 * weightRgb + 1.0);let window = b + d + f + h;let outColor = clamp((window * weightRgb + e) * reciprocalWeightRgb, vec3(0.0), vec3(1.0));return mix(e, outColor, ourParams.sharpness / 2.0);}@fragment
fn fsMain(input: VertexOutput) -> @location(0) vec4<f32> {let texSize = vec2<f32>(textureDimensions(ourTexture));let center = textureSampleBaseClampToEdge(ourTexture, ourSampler, input.uv);var adjustedRgb = clarityBoost(input.uv, texSize, center.rgb);let gray = dot(adjustedRgb, LUMINOSITY_FACTOR);adjustedRgb = mix(vec3(gray), adjustedRgb, ourParams.saturation);adjustedRgb = (adjustedRgb - 0.5) * ourParams.contrast + 0.5;adjustedRgb *= ourParams.brightness;return vec4(adjustedRgb, 1.0);}`
    });
    this.pipeline = WebGPUPlayer.device.createRenderPipeline({
      layout: "auto",
      vertex: {
        module: shaderModule,
        entryPoint: "vsMain",
        buffers: [{
          arrayStride: 8,
          attributes: [{
            format: "float32x2",
            offset: 0,
            shaderLocation: 0
          }]
        }]
      },
      fragment: {
        module: shaderModule,
        entryPoint: "fsMain",
        targets: [{
          format
        }]
      },
      primitive: {
        topology: "triangle-list"
      }
    }), this.sampler = WebGPUPlayer.device.createSampler({
      magFilter: "linear",
      minFilter: "linear"
    }), this.updateCanvas();
  }
  prepareUniformBuffer(value, classType) {
    var uniform = new classType(value),
      uniformBuffer = WebGPUPlayer.device.createBuffer({
        size: uniform.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });
    return WebGPUPlayer.device.queue.writeBuffer(uniformBuffer, 0, uniform), uniformBuffer;
  }
  updateCanvas() {
    var externalTexture = WebGPUPlayer.device.importExternalTexture({
      source: this.$video
    });
    if (!this.optionsUpdated) this.paramsBuffer = this.prepareUniformBuffer([this.toFilterId(this.options.processing), this.options.sharpness, this.options.brightness / 100, this.options.contrast / 100, this.options.saturation / 100], Float32Array), this.optionsUpdated = !0;
    this.bindGroup = WebGPUPlayer.device.createBindGroup({
      layout: this.pipeline.getBindGroupLayout(0),
      entries: [{
        binding: 0,
        resource: this.sampler
      }, {
        binding: 1,
        resource: externalTexture
      }, {
        binding: 2,
        resource: {
          buffer: this.paramsBuffer
        }
      }]
    });
  }
  updateFrame() {
    this.updateCanvas();
    var commandEncoder = WebGPUPlayer.device.createCommandEncoder(),
      passEncoder = commandEncoder.beginRenderPass({
        colorAttachments: [{
          view: this.context.getCurrentTexture().createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 1]
        }]
      });
    passEncoder.setPipeline(this.pipeline), passEncoder.setBindGroup(0, this.bindGroup), passEncoder.setVertexBuffer(0, this.vertexBuffer), passEncoder.draw(3), passEncoder.end(), WebGPUPlayer.device.queue.submit([commandEncoder.finish()]);
  }
  refreshPlayer() {
    this.optionsUpdated = !1, this.updateCanvas();
  }
  destroy() {
    var _this$paramsBuffer, _this$vertexBuffer;
    if (super.destroy(), this.isStopped = !0, this.pipeline = null, this.bindGroup = null, this.sampler = null, (_this$paramsBuffer = this.paramsBuffer) !== null && _this$paramsBuffer !== void 0 && _this$paramsBuffer.destroy(), this.paramsBuffer = null, (_this$vertexBuffer = this.vertexBuffer) !== null && _this$vertexBuffer !== void 0 && _this$vertexBuffer.destroy(), this.vertexBuffer = null, this.context) this.context.unconfigure(), this.context = null;
    console.log("WebGPU context successfully freed.");
  }
}
_defineProperty(WebGPUPlayer, "device", void 0);
class StreamSettingsStorage extends BaseSettingsStorage {
  constructor() {
    super("BetterXcloud.Stream", StreamSettingsStorage.DEFINITIONS);
    _defineProperty(this, "gameSettings", {});
    _defineProperty(this, "xboxTitleId", -1);
  }
  setGameId(id) {
    this.xboxTitleId = id;
  }
  getGameSettings(id) {
    if (id > -1) {
      if (!this.gameSettings[id]) {
        var gameStorage = new GameSettingsStorage(id);
        this.gameSettings[id] = gameStorage;
        for (var key in gameStorage.settings) this.getSettingByGame(id, key);
      }
      return this.gameSettings[id];
    }
    return null;
  }
  getSetting(key, checkUnsupported) {
    return this.getSettingByGame(this.xboxTitleId, key, checkUnsupported);
  }
  getSettingByGame(id, key, checkUnsupported) {
    var gameSettings = this.getGameSettings(id);
    if (gameSettings !== null && gameSettings !== void 0 && gameSettings.hasSetting(key)) {
      var gameValue = gameSettings.getSetting(key, checkUnsupported),
        globalValue = super.getSetting(key, checkUnsupported);
      if (globalValue === gameValue) this.deleteSettingByGame(id, key), gameValue = globalValue;
      return gameValue;
    }
    return super.getSetting(key, checkUnsupported);
  }
  setSetting(key, value, origin) {
    return this.setSettingByGame(this.xboxTitleId, key, value, origin);
  }
  setSettingByGame(id, key, value, origin) {
    var gameSettings = this.getGameSettings(id);
    if (gameSettings) return BxLogger.info("setSettingByGame", id, key, value), gameSettings.setSetting(key, value, origin);
    return BxLogger.info("setSettingByGame", id, key, value), super.setSetting(key, value, origin);
  }
  deleteSettingByGame(id, key) {
    var gameSettings = this.getGameSettings(id);
    if (gameSettings) return gameSettings.deleteSetting(key);
    return !1;
  }
  hasGameSetting(id, key) {
    var gameSettings = this.getGameSettings(id);
    return !!(gameSettings && gameSettings.hasSetting(key));
  }
  getControllerSetting(gamepadId) {
    var controllerSetting = this.getSetting("controller.settings")[gamepadId];
    if (!controllerSetting) controllerSetting = {};
    if (!controllerSetting.hasOwnProperty("shortcutPresetId")) controllerSetting.shortcutPresetId = -1;
    if (!controllerSetting.hasOwnProperty("customizationPresetId")) controllerSetting.customizationPresetId = 0;
    return controllerSetting;
  }
}
_defineProperty(StreamSettingsStorage, "DEFINITIONS", {
  "deviceVibration.mode": {
    requiredVariants: "full",
    label: t("device-vibration"),
    default: "off",
    options: {
      off: t("off"),
      on: t("on"),
      auto: t("device-vibration-not-using-gamepad")
    }
  },
  "deviceVibration.intensity": {
    requiredVariants: "full",
    label: t("vibration-intensity"),
    default: 50,
    min: 10,
    max: 100,
    params: {
      steps: 10,
      suffix: "%",
      exactTicks: 20
    }
  },
  "controller.pollingRate": {
    requiredVariants: "full",
    label: t("polling-rate"),
    default: 4,
    min: 4,
    max: 60,
    params: {
      steps: 4,
      exactTicks: 20,
      reverse: !0,
      customTextValue(value) {
        value = parseInt(value);
        var text = +(1000 / value).toFixed(2) + " Hz";
        if (value === 4) text = `${text} (${t("default")})`;
        return text;
      }
    }
  },
  "controller.settings": {
    default: {}
  },
  "nativeMkb.scroll.sensitivityX": {
    requiredVariants: "full",
    label: t("horizontal-scroll-sensitivity"),
    default: 0,
    min: 0,
    max: 1e4,
    params: {
      steps: 10,
      exactTicks: 2000,
      customTextValue: value => {
        if (!value) return t("default");
        return (value / 100).toFixed(1) + "x";
      }
    }
  },
  "nativeMkb.scroll.sensitivityY": {
    requiredVariants: "full",
    label: t("vertical-scroll-sensitivity"),
    default: 0,
    min: 0,
    max: 1e4,
    params: {
      steps: 10,
      exactTicks: 2000,
      customTextValue: value => {
        if (!value) return t("default");
        return (value / 100).toFixed(1) + "x";
      }
    }
  },
  "mkb.p1.preset.mappingId": {
    requiredVariants: "full",
    default: -1
  },
  "mkb.p1.slot": {
    requiredVariants: "full",
    default: 1,
    min: 1,
    max: 4,
    params: {
      hideSlider: !0
    }
  },
  "mkb.p2.preset.mappingId": {
    requiredVariants: "full",
    default: 0
  },
  "mkb.p2.slot": {
    requiredVariants: "full",
    default: 0,
    min: 0,
    max: 4,
    params: {
      hideSlider: !0,
      customTextValue(value) {
        return value = parseInt(value), value === 0 ? t("off") : value.toString();
      }
    }
  },
  "keyboardShortcuts.preset.inGameId": {
    requiredVariants: "full",
    default: -1
  },
  "video.player.type": {
    label: t("renderer"),
    default: "default",
    options: {
      default: t("default"),
      webgl2: t("webgl2"),
      webgpu: `${t("webgpu")} (${t("experimental")})`
    },
    suggest: {
      lowest: "default",
      highest: "webgl2"
    },
    ready: setting => {
      BxEventBus.Script.on("webgpu.ready", () => {
        if (!WebGPUPlayer.device) delete setting.options["webgpu"];
      });
    }
  },
  "video.processing": {
    label: t("clarity-boost"),
    default: "usm",
    options: {
      usm: t("unsharp-masking"),
      cas: t("amd-fidelity-cas")
    },
    suggest: {
      lowest: "usm",
      highest: "cas"
    }
  },
  "video.processing.mode": {
    label: t("clarity-boost-mode"),
    default: "performance",
    options: {
      performance: t("performance"),
      quality: t("quality")
    },
    suggest: {
      lowest: "performance",
      highest: "quality"
    }
  },
  "video.player.powerPreference": {
    label: t("renderer-configuration"),
    default: "default",
    options: {
      default: t("default"),
      "low-power": t("battery-saving"),
      "high-performance": t("high-performance")
    },
    suggest: {
      highest: "low-power"
    }
  },
  "video.maxFps": {
    label: t("limit-fps"),
    default: 60,
    min: 10,
    max: 60,
    params: {
      steps: 10,
      exactTicks: 10,
      customTextValue: value => {
        return value = parseInt(value), value === 60 ? t("unlimited") : value + "fps";
      }
    }
  },
  "video.processing.sharpness": {
    label: t("sharpness"),
    default: 0,
    min: 0,
    max: 10,
    params: {
      exactTicks: 2,
      customTextValue: value => {
        return value = parseInt(value), value === 0 ? t("off") : value.toString();
      }
    },
    suggest: {
      lowest: 0,
      highest: 2
    }
  },
  "video.ratio": {
    label: t("aspect-ratio"),
    note: STATES.browser.capabilities.touch ? t("aspect-ratio-note") : void 0,
    default: "16:9",
    options: {
      "16:9": `16:9 (${t("default")})`,
      "16:10": "16:10",
      "18:9": "18:9",
      "20:9": "20:9",
      "21:9": "21:9",
      "3:2": "3:2",
      "4:3": "4:3",
      "5:4": "5:4",
      fill: t("stretch")
    }
  },
  "video.position": {
    label: t("position"),
    note: STATES.browser.capabilities.touch ? t("aspect-ratio-note") : void 0,
    default: "center",
    options: {
      top: t("top"),
      "top-half": t("top-half"),
      center: `${t("center")} (${t("default")})`,
      "bottom-half": t("bottom-half"),
      bottom: t("bottom")
    }
  },
  "video.saturation": {
    label: t("saturation"),
    default: 100,
    min: 50,
    max: 150,
    params: {
      suffix: "%",
      ticks: 25
    }
  },
  "video.contrast": {
    label: t("contrast"),
    default: 100,
    min: 50,
    max: 150,
    params: {
      suffix: "%",
      ticks: 25
    }
  },
  "video.brightness": {
    label: t("brightness"),
    default: 100,
    min: 50,
    max: 150,
    params: {
      suffix: "%",
      ticks: 25
    }
  },
  "audio.volume": {
    label: t("volume"),
    default: 100,
    min: 0,
    max: 600,
    params: {
      steps: 10,
      suffix: "%",
      ticks: 100
    }
  },
  "stats.items": {
    label: t("stats"),
    default: ["ping", "fps", "btr", "dt", "pl", "fl"],
    multipleOptions: {
      time: t("clock"),
      play: t("playtime"),
      batt: t("battery"),
      ping: t("stat-ping"),
      jit: t("jitter"),
      fps: t("stat-fps"),
      btr: t("stat-bitrate"),
      dt: t("stat-decode-time"),
      pl: t("stat-packets-lost"),
      fl: t("stat-frames-lost"),
      dl: t("downloaded"),
      ul: t("uploaded")
    },
    params: {
      size: 0
    },
    ready: setting => {
      var multipleOptions = setting.multipleOptions;
      if (!STATES.browser.capabilities.batteryApi) delete multipleOptions["batt"];
      for (var key in multipleOptions) multipleOptions[key] = key.toUpperCase() + ": " + multipleOptions[key];
    }
  },
  "stats.showWhenPlaying": {
    label: t("show-stats-on-startup"),
    default: !1
  },
  "stats.quickGlance.enabled": {
    label: "ðŸ‘€ " + t("enable-quick-glance-mode"),
    default: !0
  },
  "stats.position": {
    label: t("position"),
    default: "top-right",
    options: {
      "top-left": t("top-left"),
      "top-center": t("top-center"),
      "top-right": t("top-right")
    }
  },
  "stats.textSize": {
    label: t("text-size"),
    default: "0.9rem",
    options: {
      "0.9rem": t("small"),
      "1.0rem": t("normal"),
      "1.1rem": t("large")
    }
  },
  "stats.opacity.all": {
    label: t("opacity"),
    default: 80,
    min: 50,
    max: 100,
    params: {
      steps: 10,
      suffix: "%",
      ticks: 10
    }
  },
  "stats.opacity.background": {
    label: t("background-opacity"),
    default: 100,
    min: 0,
    max: 100,
    params: {
      steps: 10,
      suffix: "%",
      ticks: 10
    }
  },
  "stats.colors": {
    label: t("conditional-formatting"),
    default: !1
  },
  "localCoOp.enabled": {
    requiredVariants: "full",
    label: t("enable-local-co-op-support"),
    labelIcon: BxIcon.LOCAL_CO_OP,
    default: !1,
    note: () => CE("div", !1, CE("a", {
      href: "https://github.com/redphx/better-xcloud/discussions/275",
      target: "_blank"
    }, t("enable-local-co-op-support-note")), CE("br"), "âš ï¸ " + t("unexpected-behavior"))
  }
});
function migrateStreamSettings() {
  var storage = window.localStorage,
    globalSettings = JSON.parse(storage.getItem("BetterXcloud") || "{}"),
    streamSettings = JSON.parse(storage.getItem("BetterXcloud.Stream") || "{}"),
    modified2 = !1;
  for (var key in globalSettings) if (isStreamPref(key)) {
    if (!streamSettings.hasOwnProperty(key)) streamSettings[key] = globalSettings[key];
    delete globalSettings[key], modified2 = !0;
  }
  if (modified2) storage.setItem("BetterXcloud", JSON.stringify(globalSettings)), storage.setItem("BetterXcloud.Stream", JSON.stringify(streamSettings));
}
migrateStreamSettings();
var STORAGE = {
    Global: new GlobalSettingsStorage(),
    Stream: new StreamSettingsStorage()
  },
  streamSettingsStorage = STORAGE.Stream,
  getStreamPrefDefinition = streamSettingsStorage.getDefinition.bind(streamSettingsStorage),
  getStreamPref = streamSettingsStorage.getSetting.bind(streamSettingsStorage),
  setStreamPref = streamSettingsStorage.setSetting.bind(streamSettingsStorage),
  getGamePref = streamSettingsStorage.getSettingByGame.bind(streamSettingsStorage),
  setGamePref = streamSettingsStorage.setSettingByGame.bind(streamSettingsStorage),
  setGameIdPref = streamSettingsStorage.setGameId.bind(streamSettingsStorage),
  hasGamePref = streamSettingsStorage.hasGameSetting.bind(streamSettingsStorage);
STORAGE.Stream = streamSettingsStorage;
var globalSettingsStorage = STORAGE.Global,
  getGlobalPrefDefinition = globalSettingsStorage.getDefinition.bind(globalSettingsStorage),
  getGlobalPref = globalSettingsStorage.getSetting.bind(globalSettingsStorage),
  setGlobalPref = globalSettingsStorage.setSetting.bind(globalSettingsStorage);
function isGlobalPref(prefKey) {
  return ALL_PREFS.global.includes(prefKey);
}
function isStreamPref(prefKey) {
  return ALL_PREFS.stream.includes(prefKey);
}
function getPrefInfo(prefKey) {
  if (isGlobalPref(prefKey)) return {
    storage: STORAGE.Global,
    definition: getGlobalPrefDefinition(prefKey)
  };else if (isStreamPref(prefKey)) return {
    storage: STORAGE.Stream,
    definition: getStreamPrefDefinition(prefKey)
  };
  return alert("Missing pref definition: " + prefKey), {};
}
function setPref(prefKey, value, origin) {
  if (isGlobalPref(prefKey)) setGlobalPref(prefKey, value, origin);else if (isStreamPref(prefKey)) setStreamPref(prefKey, value, origin);
}
function checkForUpdate() {
  if (SCRIPT_VERSION.includes("beta")) return;
  fetch("https://api.github.com/repos/redphx/better-xcloud/releases/latest").then(response => response.json()).then(json => {
    setGlobalPref("version.latest", json.tag_name.substring(1), "direct"), setGlobalPref("version.current", SCRIPT_VERSION, "direct");
  });
  var CHECK_INTERVAL_SECONDS = 7200,
    currentVersion = getGlobalPref("version.current"),
    lastCheck = getGlobalPref("version.lastCheck"),
    now = Math.round(+new Date() / 1000);
  if (currentVersion === SCRIPT_VERSION && now - lastCheck < CHECK_INTERVAL_SECONDS) return;
  setGlobalPref("version.lastCheck", now, "direct"), Translations.updateTranslations(currentVersion === SCRIPT_VERSION);
}
function disablePwa() {
  if (!(window.navigator.orgUserAgent || window.navigator.userAgent || "").toLowerCase()) return;
  if (!!AppInterface || UserAgent.isSafariMobile()) Object.defineProperty(window.navigator, "standalone", {
    value: !0
  });
}
function hashCode(str) {
  var hash = 0;
  for (var i = 0, len = str.length; i < len; i++) {
    var chr = str.charCodeAt(i);
    hash = (hash << 5) - hash + chr, hash |= 0;
  }
  return hash;
}
function renderString(str, obj) {
  return str.replace(/\$\{([A-Za-z0-9_$]+)\}|\$([A-Za-z0-9_$]+)\$/g, (match, p1, p2) => {
    var name = p1 || p2;
    return name in obj ? obj[name] : match;
  });
}
function ceilToNearest(value, interval) {
  return Math.ceil(value / interval) * interval;
}
function floorToNearest(value, interval) {
  return Math.floor(value / interval) * interval;
}
function copyToClipboard(_x) {
  return _copyToClipboard.apply(this, arguments);
}
function _copyToClipboard() {
  _copyToClipboard = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee84(text) {
    var showToast,
      _args84 = arguments,
      _t43;
    return _regenerator().w(function (_context84) {
      while (1) switch (_context84.p = _context84.n) {
        case 0:
          showToast = _args84.length > 1 && _args84[1] !== undefined ? _args84[1] : !0;
          _context84.p = 1;
          _context84.n = 2;
          return navigator.clipboard.writeText(text);
        case 2:
          showToast && Toast.show("Copied to clipboard", "", {
            instant: !0
          });
          return _context84.a(2, !0);
        case 3:
          _context84.p = 3;
          _t43 = _context84.v;
          console.error("Failed to copy: ", _t43), showToast && Toast.show("Failed to copy", "", {
            instant: !0
          });
          return _context84.a(2, !1);
      }
    }, _callee84, null, [[1, 3]]);
  }));
  return _copyToClipboard.apply(this, arguments);
}
function productTitleToSlug(title) {
  return title.replace(/[;,/?:@&=+_`~$%#^*()!^â„¢\xae\xa9]/g, "").replace(/\|/g, "-").replace(/ {2,}/g, " ").trim().substr(0, 50).replace(/ /g, "-").toLowerCase();
}
function parseDetailsPath(path) {
  var matches = /*#__PURE__*/_wrapRegExp(/\/games\/([^\/]+)\/(\w+)/, {
    titleSlug: 1,
    productId: 2
  }).exec(path);
  if (!(matches !== null && matches !== void 0 && matches.groups)) return {};
  var titleSlug = matches.groups.titleSlug.replaceAll("|", "-"),
    productId = matches.groups.productId;
  return {
    titleSlug,
    productId
  };
}
function clearAllData() {
  for (var i = localStorage.length - 1; i >= 0; i--) {
    var key = localStorage.key(i);
    if (!key) continue;
    if (key.startsWith("BetterXcloud") || key.startsWith("better_xcloud")) localStorage.removeItem(key);
  }
  try {
    indexedDB.deleteDatabase(LocalDb.DB_NAME);
  } catch (e) {}
  alert(t("clear-data-success"));
}
function containsAll(arr, values) {
  return values.every(val => arr.includes(val));
}
function blockAllNotifications() {
  var blockFeatures = getGlobalPref("block.features");
  return containsAll(blockFeatures, ["friends", "notifications-achievements", "notifications-invites"]);
}
function blockSomeNotifications() {
  var blockFeatures = getGlobalPref("block.features");
  if (blockAllNotifications()) return !1;
  return ["friends", "notifications-achievements", "notifications-invites"].some(value => blockFeatures.includes(value));
}
function isPlainObject(input) {
  return _typeof(input) === "object" && input !== null && input.constructor === Object;
}
class SoundShortcut {
  static adjustGainNodeVolume(amount) {
    if (!getGlobalPref("audio.volume.booster.enabled")) return 0;
    var currentValue = getStreamPref("audio.volume"),
      nearestValue;
    if (amount > 0) nearestValue = ceilToNearest(currentValue, amount);else nearestValue = floorToNearest(currentValue, -1 * amount);
    var newValue;
    if (currentValue !== nearestValue) newValue = nearestValue;else newValue = currentValue + amount;
    return newValue = setStreamPref("audio.volume", newValue, "direct"), SoundShortcut.setGainNodeVolume(newValue), Toast.show(`${t("stream")} â¯ ${t("volume")}`, newValue + "%", {
      instant: !0
    }), newValue;
  }
  static setGainNodeVolume(value) {
    STATES.currentStream.audioGainNode && (STATES.currentStream.audioGainNode.gain.value = value / 100);
  }
  static muteUnmute() {
    var _document$querySelect;
    if (getGlobalPref("audio.volume.booster.enabled") && STATES.currentStream.audioGainNode) {
      var gainValue = STATES.currentStream.audioGainNode.gain.value,
        settingValue = getStreamPref("audio.volume"),
        targetValue;
      if (settingValue === 0) targetValue = 100, setStreamPref("audio.volume", targetValue, "direct");else if (gainValue === 0) targetValue = settingValue;else targetValue = 0;
      var status;
      if (targetValue === 0) status = t("muted");else status = targetValue + "%";
      SoundShortcut.setGainNodeVolume(targetValue), Toast.show(`${t("stream")} â¯ ${t("volume")}`, status, {
        instant: !0
      }), BxEventBus.Stream.emit("speaker.state.changed", {
        state: targetValue === 0 ? 1 : 0
      });
      return;
    }
    var $media = (_document$querySelect = document.querySelector("div[data-testid=media-container] audio")) !== null && _document$querySelect !== void 0 ? _document$querySelect : document.querySelector("div[data-testid=media-container] video");
    if ($media) {
      $media.muted = !$media.muted;
      var _status = $media.muted ? t("muted") : t("unmuted");
      Toast.show(`${t("stream")} â¯ ${t("volume")}`, _status, {
        instant: !0
      }), BxEventBus.Stream.emit("speaker.state.changed", {
        state: $media.muted ? 1 : 0
      });
    }
  }
}
class StreamUiShortcut {
  static showHideStreamMenu() {
    window.BX_EXPOSED.showStreamMenu && window.BX_EXPOSED.showStreamMenu();
  }
}
class StreamStatsCollector {
  calculateGrade(value, grades) {
    return value > grades[2] ? "bad" : value > grades[1] ? "ok" : value > grades[0] ? "good" : "";
  }
  constructor() {
    _defineProperty(this, "LOG_TAG", "StreamStatsCollector");
    _defineProperty(this, "currentStats", {
      ping: {
        current: -1,
        grades: [40, 75, 100],
        toString() {
          return this.current === -1 ? "???" : this.current.toString().padStart(3);
        }
      },
      jit: {
        current: 0,
        grades: [30, 40, 60],
        toString() {
          return `${this.current.toFixed(1)}ms`.padStart(6);
        }
      },
      fps: {
        current: 0,
        toString() {
          var maxFps = getStreamPref("video.maxFps");
          return maxFps < 60 ? `${maxFps}/${this.current}`.padStart(5) : this.current.toString();
        }
      },
      btr: {
        current: 0,
        toString() {
          return `${this.current.toFixed(1)} Mbps`.padStart(9);
        }
      },
      fl: {
        received: 0,
        dropped: 0,
        toString() {
          var percentage = (this.dropped * 100 / (this.dropped + this.received || 1)).toFixed(1);
          return percentage.startsWith("0.") ? this.dropped.toString() : `${this.dropped} (${percentage}%)`;
        }
      },
      pl: {
        received: 0,
        dropped: 0,
        toString() {
          var percentage = (this.dropped * 100 / (this.dropped + this.received || 1)).toFixed(1);
          return percentage.startsWith("0.") ? this.dropped.toString() : `${this.dropped} (${percentage}%)`;
        }
      },
      dt: {
        current: 0,
        total: 0,
        grades: [6, 9, 12],
        toString() {
          return isNaN(this.current) ? "??ms" : `${this.current.toFixed(1)}ms`.padStart(6);
        }
      },
      dl: {
        total: 0,
        toString() {
          return humanFileSize(this.total).padStart(8);
        }
      },
      ul: {
        total: 0,
        toString() {
          return humanFileSize(this.total);
        }
      },
      play: {
        seconds: 0,
        startTime: 0,
        toString() {
          return secondsToHm(this.seconds);
        }
      },
      batt: {
        current: 100,
        start: 100,
        isCharging: !1,
        toString() {
          var text = `${this.current}%`;
          if (this.current !== this.start) {
            var diffLevel = Math.round(this.current - this.start),
              sign = diffLevel > 0 ? "+" : "";
            text += ` (${sign}${diffLevel}%)`;
          }
          return text;
        }
      },
      time: {
        toString() {
          return new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: !1
          });
        }
      }
    });
    _defineProperty(this, "lastVideoStat", void 0);
    _defineProperty(this, "selectedCandidatePairId", null);
    BxLogger.info(this.LOG_TAG, "constructor()");
  }
  collect() {
    var _this15 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
      var _STATES$currentStream;
      var stats, found, batteryLevel, isCharging, bm, battery, playTime, now, _t6;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.p = _context18.n) {
          case 0:
            _context18.n = 1;
            return (_STATES$currentStream = STATES.currentStream.peerConnection) === null || _STATES$currentStream === void 0 ? void 0 : _STATES$currentStream.getStats();
          case 1:
            stats = _context18.v;
            if (stats) {
              _context18.n = 2;
              break;
            }
            return _context18.a(2);
          case 2:
            if (!_this15.selectedCandidatePairId) {
              found = !1;
              stats.forEach(stat => {
                if (found || stat.type !== "transport") return;
                if (stat = stat, stat.iceState === "connected" && stat.selectedCandidatePairId) _this15.selectedCandidatePairId = stat.selectedCandidatePairId, found = !0;
              });
            }
            stats.forEach(stat => {
              if (stat.type === "inbound-rtp" && stat.kind === "video") {
                var fps = _this15.currentStats["fps"];
                fps.current = stat.framesPerSecond || 0;
                var pl = _this15.currentStats["pl"];
                pl.dropped = Math.max(0, stat.packetsLost), pl.received = stat.packetsReceived;
                var fl = _this15.currentStats["fl"];
                if (fl.dropped = stat.framesDropped, fl.received = stat.framesReceived, !_this15.lastVideoStat) {
                  _this15.lastVideoStat = stat;
                  return;
                }
                var lastStat = _this15.lastVideoStat,
                  jit = _this15.currentStats["jit"],
                  bufferDelayDiff = stat.jitterBufferDelay - lastStat.jitterBufferDelay,
                  emittedCountDiff = stat.jitterBufferEmittedCount - lastStat.jitterBufferEmittedCount;
                if (emittedCountDiff > 0) jit.current = bufferDelayDiff / emittedCountDiff * 1000;
                var btr = _this15.currentStats["btr"],
                  timeDiff = stat.timestamp - lastStat.timestamp;
                btr.current = 8 * (stat.bytesReceived - lastStat.bytesReceived) / timeDiff / 1000;
                var dt = _this15.currentStats["dt"];
                dt.total = stat.totalDecodeTime - lastStat.totalDecodeTime;
                var framesDecodedDiff = stat.framesDecoded - lastStat.framesDecoded;
                dt.current = dt.total / framesDecodedDiff * 1000, _this15.lastVideoStat = stat;
              } else if (_this15.selectedCandidatePairId && stat.type === "candidate-pair" && stat.id === _this15.selectedCandidatePairId) {
                var ping = _this15.currentStats["ping"];
                ping.current = stat.currentRoundTripTime ? stat.currentRoundTripTime * 1000 : -1;
                var dl = _this15.currentStats["dl"];
                dl.total = stat.bytesReceived;
                var ul = _this15.currentStats["ul"];
                ul.total = stat.bytesSent;
              }
            });
            batteryLevel = 100, isCharging = !1;
            if (!STATES.browser.capabilities.batteryApi) {
              _context18.n = 6;
              break;
            }
            _context18.p = 3;
            _context18.n = 4;
            return navigator.getBattery();
          case 4:
            bm = _context18.v;
            isCharging = bm.charging, batteryLevel = Math.round(bm.level * 100);
            _context18.n = 6;
            break;
          case 5:
            _context18.p = 5;
            _t6 = _context18.v;
          case 6:
            battery = _this15.currentStats["batt"];
            battery.current = batteryLevel, battery.isCharging = isCharging;
            playTime = _this15.currentStats["play"], now = +new Date();
            playTime.seconds = Math.ceil((now - playTime.startTime) / 1000);
          case 7:
            return _context18.a(2);
        }
      }, _callee18, null, [[3, 5]]);
    }))();
  }
  getStat(kind) {
    return this.currentStats[kind];
  }
  reset() {
    var playTime = this.currentStats["play"];
    playTime.seconds = 0, playTime.startTime = +new Date();
    try {
      STATES.browser.capabilities.batteryApi && navigator.getBattery().then(bm => {
        this.currentStats["batt"].start = Math.round(bm.level * 100);
      });
    } catch (e) {}
  }
  static setupEvents() {
    BxEventBus.Stream.on("state.playing", () => {
      StreamStatsCollector.getInstance().reset();
    });
  }
}
_StreamStatsCollector = StreamStatsCollector;
_defineProperty(StreamStatsCollector, "instance", void 0);
_defineProperty(StreamStatsCollector, "getInstance", () => {
  var _StreamStatsCollector2;
  return (_StreamStatsCollector2 = _StreamStatsCollector.instance) !== null && _StreamStatsCollector2 !== void 0 ? _StreamStatsCollector2 : _StreamStatsCollector.instance = new _StreamStatsCollector();
});
_defineProperty(StreamStatsCollector, "INTERVAL_BACKGROUND", 60000);
class StreamStats {
  constructor() {
    var _this16 = this;
    _defineProperty(this, "LOG_TAG", "StreamStats");
    _defineProperty(this, "isRunning", !1);
    _defineProperty(this, "intervalId", void 0);
    _defineProperty(this, "REFRESH_INTERVAL", 1000);
    _defineProperty(this, "stats", {
      time: {
        name: t("clock"),
        $element: CE("span")
      },
      play: {
        name: t("playtime"),
        $element: CE("span")
      },
      batt: {
        name: t("battery"),
        $element: CE("span")
      },
      ping: {
        name: t("stat-ping"),
        $element: CE("span")
      },
      jit: {
        name: t("jitter"),
        $element: CE("span")
      },
      fps: {
        name: t("stat-fps"),
        $element: CE("span")
      },
      btr: {
        name: t("stat-bitrate"),
        $element: CE("span")
      },
      dt: {
        name: t("stat-decode-time"),
        $element: CE("span")
      },
      pl: {
        name: t("stat-packets-lost"),
        $element: CE("span")
      },
      fl: {
        name: t("stat-frames-lost"),
        $element: CE("span")
      },
      dl: {
        name: t("downloaded"),
        $element: CE("span")
      },
      ul: {
        name: t("uploaded"),
        $element: CE("span")
      }
    });
    _defineProperty(this, "$container", void 0);
    _defineProperty(this, "boundOnStreamHudStateChanged", void 0);
    _defineProperty(this, "isHidden", () => this.$container.classList.contains("bx-gone"));
    _defineProperty(this, "isGlancing", () => this.$container.dataset.display === "glancing");
    _defineProperty(this, "update", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
      var forceUpdate,
        PREF_STATS_CONDITIONAL_FORMATTING,
        grade,
        statsCollector,
        statKey,
        stat,
        value,
        $element,
        _args19 = arguments;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.n) {
          case 0:
            forceUpdate = _args19.length > 0 && _args19[0] !== undefined ? _args19[0] : !1;
            if (!(!forceUpdate && _this16.isHidden() || !STATES.currentStream.peerConnection)) {
              _context19.n = 1;
              break;
            }
            _this16.destroy();
            return _context19.a(2);
          case 1:
            PREF_STATS_CONDITIONAL_FORMATTING = getStreamPref("stats.colors"), grade = "", statsCollector = StreamStatsCollector.getInstance();
            _context19.n = 2;
            return statsCollector.collect();
          case 2:
            for (statKey in _this16.stats) {
              grade = "";
              stat = _this16.stats[statKey], value = statsCollector.getStat(statKey), $element = stat.$element;
              if ($element.textContent = value.toString(), PREF_STATS_CONDITIONAL_FORMATTING && "grades" in value) grade = statsCollector.calculateGrade(value.current, value.grades);
              if ($element.dataset.grade !== grade) $element.dataset.grade = grade;
            }
          case 3:
            return _context19.a(2);
        }
      }, _callee19);
    })));
    BxLogger.info(this.LOG_TAG, "constructor()"), this.boundOnStreamHudStateChanged = this.onStreamHudStateChanged.bind(this), BxEventBus.Stream.on("ui.streamHud.rendered", this.boundOnStreamHudStateChanged), this.render();
  }
  start() {
    var _arguments8 = arguments,
      _this17 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20() {
      var glancing;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.n) {
          case 0:
            glancing = _arguments8.length > 0 && _arguments8[0] !== undefined ? _arguments8[0] : !1;
            if (!(_this17.isRunning || !_this17.isHidden() || glancing && _this17.isGlancing())) {
              _context20.n = 1;
              break;
            }
            return _context20.a(2);
          case 1:
            _this17.isRunning = !0;
            _this17.intervalId && clearInterval(_this17.intervalId);
            _context20.n = 2;
            return _this17.update(!0);
          case 2:
            _this17.$container.classList.remove("bx-gone");
            _this17.$container.dataset.display = glancing ? "glancing" : "fixed";
            _this17.intervalId = window.setInterval(_this17.update, _this17.REFRESH_INTERVAL);
          case 3:
            return _context20.a(2);
        }
      }, _callee20);
    }))();
  }
  stop() {
    var _arguments9 = arguments,
      _this18 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21() {
      var glancing;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.n) {
          case 0:
            glancing = _arguments9.length > 0 && _arguments9[0] !== undefined ? _arguments9[0] : !1;
            if (!(glancing && !_this18.isGlancing())) {
              _context21.n = 1;
              break;
            }
            return _context21.a(2);
          case 1:
            _this18.isRunning = !1, _this18.intervalId && clearInterval(_this18.intervalId), _this18.intervalId = null, _this18.$container.removeAttribute("data-display"), _this18.$container.classList.add("bx-gone");
          case 2:
            return _context21.a(2);
        }
      }, _callee21);
    }))();
  }
  toggle() {
    var _this19 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22() {
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            if (!_this19.isGlancing()) {
              _context22.n = 1;
              break;
            }
            _this19.$container && (_this19.$container.dataset.display = "fixed");
            _context22.n = 4;
            break;
          case 1:
            if (!_this19.isHidden()) {
              _context22.n = 3;
              break;
            }
            _context22.n = 2;
            return _this19.start();
          case 2:
            _context22.n = 4;
            break;
          case 3:
            _context22.n = 4;
            return _this19.stop();
          case 4:
            return _context22.a(2);
        }
      }, _callee22);
    }))();
  }
  destroy() {
    this.stop(), this.hideSettingsUi();
  }
  onStreamHudStateChanged(_ref2) {
    var expanded = _ref2.expanded;
    if (!getStreamPref("stats.quickGlance.enabled")) return;
    if (expanded) this.isHidden() && this.start(!0);else this.stop(!0);
  }
  refreshStyles() {
    var PREF_ITEMS = getStreamPref("stats.items"),
      PREF_OPACITY_BG = getStreamPref("stats.opacity.background"),
      $container = this.$container;
    if ($container.dataset.stats = "[" + PREF_ITEMS.join("][") + "]", $container.dataset.position = getStreamPref("stats.position"), PREF_OPACITY_BG === 0) $container.style.removeProperty("background-color"), $container.dataset.shadow = "true";else delete $container.dataset.shadow, $container.style.backgroundColor = `rgba(0, 0, 0, ${PREF_OPACITY_BG}%)`;
    $container.style.opacity = getStreamPref("stats.opacity.all") + "%", $container.style.fontSize = getStreamPref("stats.textSize");
  }
  hideSettingsUi() {
    if (this.isGlancing() && !getStreamPref("stats.quickGlance.enabled")) this.stop();
  }
  render() {
    var _this20 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23() {
      var statKey, stat, $div;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            _this20.$container = CE("div", {
              class: "bx-stats-bar bx-gone"
            });
            for (statKey in _this20.stats) {
              stat = _this20.stats[statKey], $div = CE("div", {
                class: `bx-stat-${statKey}`,
                title: stat.name
              }, CE("label", !1, statKey.toUpperCase()), stat.$element);
              _this20.$container.appendChild($div);
            }
            _this20.refreshStyles(), document.documentElement.appendChild(_this20.$container);
          case 1:
            return _context23.a(2);
        }
      }, _callee23);
    }))();
  }
  static setupEvents() {
    BxEventBus.Stream.on("state.playing", () => {
      var PREF_STATS_QUICK_GLANCE = getStreamPref("stats.quickGlance.enabled"),
        PREF_STATS_SHOW_WHEN_PLAYING = getStreamPref("stats.showWhenPlaying"),
        streamStats = StreamStats.getInstance();
      if (PREF_STATS_SHOW_WHEN_PLAYING) streamStats.start();else if (PREF_STATS_QUICK_GLANCE) !PREF_STATS_SHOW_WHEN_PLAYING && streamStats.start(!0);
    });
  }
  static refreshStyles() {
    StreamStats.getInstance().refreshStyles();
  }
}
_StreamStats = StreamStats;
_defineProperty(StreamStats, "instance", void 0);
_defineProperty(StreamStats, "getInstance", () => {
  var _StreamStats$instance;
  return (_StreamStats$instance = _StreamStats.instance) !== null && _StreamStats$instance !== void 0 ? _StreamStats$instance : _StreamStats.instance = new _StreamStats();
});
class KeyHelper {
  static getKeyFromEvent(e) {
    var code = null,
      modifiers;
    if (e instanceof KeyboardEvent) code = e.code || e.key, modifiers = 0, modifiers ^= e.ctrlKey ? 1 : 0, modifiers ^= e.shiftKey ? 2 : 0, modifiers ^= e.altKey ? 4 : 0;else if (e instanceof WheelEvent) {
      if (e.deltaY < 0) code = "ScrollUp";else if (e.deltaY > 0) code = "ScrollDown";else if (e.deltaX < 0) code = "ScrollLeft";else if (e.deltaX > 0) code = "ScrollRight";
    } else if (e instanceof MouseEvent) code = "Mouse" + e.button;
    if (code) {
      var results = {
        code
      };
      if (modifiers) results.modifiers = modifiers;
      return results;
    }
    return null;
  }
  static getFullKeyCodeFromEvent(e) {
    var key = KeyHelper.getKeyFromEvent(e);
    return key ? `${key.code}:${key.modifiers || 0}` : "";
  }
  static parseFullKeyCode(str) {
    if (!str) return null;
    var tmp = str.split(":"),
      code = tmp[0],
      modifiers = parseInt(tmp[1]);
    return {
      code,
      modifiers
    };
  }
  static codeToKeyName(key) {
    var code = key.code,
      modifiers = key.modifiers,
      text = [KeyHelper.NON_PRINTABLE_KEYS[code] || code.startsWith("Key") && code.substring(3) || code.startsWith("Digit") && code.substring(5) || code.startsWith("Numpad") && "Numpad " + code.substring(6) || code.startsWith("Arrow") && "Arrow " + code.substring(5) || code.endsWith("Lock") && code.replace("Lock", " Lock") || code.endsWith("Left") && "Left " + code.replace("Left", "") || code.endsWith("Right") && "Right " + code.replace("Right", "") || code];
    if (modifiers && modifiers !== 0) {
      if (!code.startsWith("Control") && !code.startsWith("Shift") && !code.startsWith("Alt")) {
        if (modifiers & 2) text.unshift("Shift");
        if (modifiers & 4) text.unshift("Alt");
        if (modifiers & 1) text.unshift("Ctrl");
      }
    }
    return text.join(" + ");
  }
}
_defineProperty(KeyHelper, "NON_PRINTABLE_KEYS", {
  Backquote: "`",
  Minus: "-",
  Equal: "=",
  BracketLeft: "[",
  BracketRight: "]",
  Backslash: "\\",
  Semicolon: ";",
  Quote: "'",
  Comma: ",",
  Period: ".",
  Slash: "/",
  NumpadMultiply: "Numpad *",
  NumpadAdd: "Numpad +",
  NumpadSubtract: "Numpad -",
  NumpadDecimal: "Numpad .",
  NumpadDivide: "Numpad /",
  NumpadEqual: "Numpad =",
  Mouse0: "Left Click",
  Mouse2: "Right Click",
  Mouse1: "Middle Click",
  ScrollUp: "Scroll Up",
  ScrollDown: "Scroll Down",
  ScrollLeft: "Scroll Left",
  ScrollRight: "Scroll Right"
});
class PointerClient {
  constructor() {
    _defineProperty(this, "LOG_TAG", "PointerClient");
    _defineProperty(this, "REQUIRED_PROTOCOL_VERSION", 2);
    _defineProperty(this, "socket", void 0);
    _defineProperty(this, "mkbHandler", void 0);
    BxLogger.info(this.LOG_TAG, "constructor()");
  }
  start(port, mkbHandler) {
    if (!port) throw new Error("PointerServer port is 0");
    this.mkbHandler = mkbHandler, this.socket = new WebSocket(`ws://localhost:${port}`), this.socket.binaryType = "arraybuffer", this.socket.addEventListener("open", event => {
      BxLogger.info(this.LOG_TAG, "connected");
    }), this.socket.addEventListener("error", event => {
      BxLogger.error(this.LOG_TAG, event), Toast.show("Cannot setup mouse: " + event);
    }), this.socket.addEventListener("close", event => {
      this.socket = null;
    }), this.socket.addEventListener("message", event => {
      var dataView = new DataView(event.data),
        messageType = dataView.getInt8(0),
        offset = Int8Array.BYTES_PER_ELEMENT;
      switch (messageType) {
        case 127:
          var protocolVersion = this.onProtocolVersion(dataView, offset);
          if (BxLogger.info(this.LOG_TAG, "Protocol version", protocolVersion), protocolVersion !== this.REQUIRED_PROTOCOL_VERSION) alert("Required MKB protocol: " + protocolVersion), this.stop();
          break;
        case 1:
          this.onMove(dataView, offset);
          break;
        case 2:
        case 3:
          this.onPress(messageType, dataView, offset);
          break;
        case 4:
          this.onScroll(dataView, offset);
          break;
        case 5:
          this.onPointerCaptureChanged(dataView, offset);
      }
    });
  }
  onProtocolVersion(dataView, offset) {
    return dataView.getUint16(offset);
  }
  onMove(dataView, offset) {
    var _this$mkbHandler;
    var x = dataView.getInt16(offset);
    offset += Int16Array.BYTES_PER_ELEMENT;
    var y = dataView.getInt16(offset);
    (_this$mkbHandler = this.mkbHandler) === null || _this$mkbHandler === void 0 || _this$mkbHandler.handleMouseMove({
      movementX: x,
      movementY: y
    });
  }
  onPress(messageType, dataView, offset) {
    var _this$mkbHandler2;
    var button = dataView.getUint8(offset);
    (_this$mkbHandler2 = this.mkbHandler) === null || _this$mkbHandler2 === void 0 || _this$mkbHandler2.handleMouseClick({
      pointerButton: button,
      pressed: messageType === 2
    });
  }
  onScroll(dataView, offset) {
    var _this$mkbHandler3;
    var vScroll = dataView.getInt16(offset);
    offset += Int16Array.BYTES_PER_ELEMENT;
    var hScroll = dataView.getInt16(offset);
    (_this$mkbHandler3 = this.mkbHandler) === null || _this$mkbHandler3 === void 0 || _this$mkbHandler3.handleMouseWheel({
      vertical: vScroll,
      horizontal: hScroll
    });
  }
  onPointerCaptureChanged(dataView, offset) {
    var _this$mkbHandler4;
    dataView.getInt8(offset) !== 1 && ((_this$mkbHandler4 = this.mkbHandler) === null || _this$mkbHandler4 === void 0 ? void 0 : _this$mkbHandler4.stop());
  }
  stop() {
    try {
      var _this$socket;
      (_this$socket = this.socket) === null || _this$socket === void 0 || _this$socket.close();
    } catch (e) {}
    this.socket = null;
  }
}
_PointerClient = PointerClient;
_defineProperty(PointerClient, "instance", void 0);
_defineProperty(PointerClient, "getInstance", () => {
  var _PointerClient$instan;
  return (_PointerClient$instan = _PointerClient.instance) !== null && _PointerClient$instan !== void 0 ? _PointerClient$instan : _PointerClient.instance = new _PointerClient();
});
class MouseDataProvider {
  constructor(handler) {
    _defineProperty(this, "mkbHandler", void 0);
    this.mkbHandler = handler;
  }
  init() {}
  destroy() {}
}
class MkbHandler {}
class MkbPopup {
  constructor() {
    _defineProperty(this, "popupType", void 0);
    _defineProperty(this, "$popup", void 0);
    _defineProperty(this, "$title", void 0);
    _defineProperty(this, "$btnActivate", void 0);
    _defineProperty(this, "mkbHandler", void 0);
    _defineProperty(this, "onActivate", e => {
      e.preventDefault(), this.mkbHandler.toggle(!0);
    });
    this.render(), BxEventBus.Stream.on("keyboardShortcuts.updated", () => {
      var $newButton = this.createActivateButton();
      this.$btnActivate.replaceWith($newButton), this.$btnActivate = $newButton;
    });
  }
  attachMkbHandler(handler) {
    this.mkbHandler = handler, this.popupType = handler instanceof NativeMkbHandler ? "native" : "virtual", this.$popup.dataset.type = this.popupType, this.$title.innerText = t(this.popupType === "native" ? "native-mkb" : "virtual-controller");
  }
  toggleVisibility(show) {
    this.$popup.classList.toggle("bx-gone", !show), show && this.moveOffscreen(!1);
  }
  moveOffscreen(doMove) {
    this.$popup.classList.toggle("bx-offscreen", doMove);
  }
  createActivateButton() {
    var options = {
        style: 1 | 1024 | 128,
        label: t("activate"),
        onClick: this.onActivate
      },
      shortcutKey = StreamSettings.findKeyboardShortcut("mkb.toggle");
    if (shortcutKey) options.secondaryText = t("press-key-to-toggle-mkb", {
      key: KeyHelper.codeToKeyName(shortcutKey)
    });
    return createButton(options);
  }
  render() {
    this.$popup = CE("div", {
      class: "bx-mkb-pointer-lock-msg bx-gone"
    }, this.$title = CE("p"), this.$btnActivate = this.createActivateButton(), CE("div", !1, createButton({
      label: t("ignore"),
      style: 8,
      onClick: e => {
        e.preventDefault(), this.mkbHandler.toggle(!1), this.mkbHandler.waitForMouseData(!1);
      }
    }), createButton({
      label: t("manage"),
      icon: BxIcon.MANAGE,
      style: 64,
      onClick: () => {
        var dialog = SettingsDialog.getInstance();
        dialog.focusTab("mkb"), dialog.show();
      }
    }))), document.documentElement.appendChild(this.$popup);
  }
  reset() {
    this.toggleVisibility(!0), this.moveOffscreen(!1);
  }
}
_MkbPopup = MkbPopup;
_defineProperty(MkbPopup, "instance", void 0);
_defineProperty(MkbPopup, "getInstance", () => {
  var _MkbPopup$instance;
  return (_MkbPopup$instance = _MkbPopup.instance) !== null && _MkbPopup$instance !== void 0 ? _MkbPopup$instance : _MkbPopup.instance = new _MkbPopup();
});
class NativeMkbHandler extends MkbHandler {
  static getInstance() {
    if (typeof NativeMkbHandler.instance === "undefined") if (NativeMkbHandler.isAllowed()) NativeMkbHandler.instance = new NativeMkbHandler();else NativeMkbHandler.instance = null;
    return NativeMkbHandler.instance;
  }
  constructor() {
    super();
    _defineProperty(this, "LOG_TAG", "NativeMkbHandler");
    _defineProperty(this, "pointerClient", void 0);
    _defineProperty(this, "enabled", !1);
    _defineProperty(this, "mouseButtonsPressed", 0);
    _defineProperty(this, "mouseVerticalMultiply", 0);
    _defineProperty(this, "mouseHorizontalMultiply", 0);
    _defineProperty(this, "inputChannel", void 0);
    _defineProperty(this, "popup", void 0);
    _defineProperty(this, "onPollingModeChanged", e => {
      var move = window.BX_STREAM_SETTINGS.xCloudPollingMode !== "none";
      this.popup.moveOffscreen(move);
    });
    _defineProperty(this, "onDialogShown", () => {
      document.pointerLockElement && document.exitPointerLock();
    });
    BxLogger.info(this.LOG_TAG, "constructor()"), this.popup = MkbPopup.getInstance(), this.popup.attachMkbHandler(this);
  }
  onKeyboardEvent(e) {
    if (e.type === "keyup" && e.code === "F8") {
      e.preventDefault(), this.toggle();
      return;
    }
  }
  onPointerLockRequested(e) {
    AppInterface.requestPointerCapture(), this.start();
  }
  onPointerLockExited(e) {
    AppInterface.releasePointerCapture(), this.stop();
  }
  handleEvent(event) {
    switch (event.type) {
      case "keyup":
        this.onKeyboardEvent(event);
        break;
      case BxEvent.POINTER_LOCK_REQUESTED:
        this.onPointerLockRequested(event);
        break;
      case BxEvent.POINTER_LOCK_EXITED:
        this.onPointerLockExited(event);
        break;
      case BxEvent.XCLOUD_POLLING_MODE_CHANGED:
        this.onPollingModeChanged(event);
        break;
    }
  }
  init() {
    this.pointerClient = PointerClient.getInstance(), this.inputChannel = window.BX_EXPOSED.inputChannel, this.updateInputConfigurationAsync(!1);
    try {
      this.pointerClient.start(STATES.pointerServerPort, this);
    } catch (e) {
      Toast.show("Cannot enable Mouse & Keyboard feature");
    }
    this.mouseVerticalMultiply = getStreamPref("nativeMkb.scroll.sensitivityY"), this.mouseHorizontalMultiply = getStreamPref("nativeMkb.scroll.sensitivityX"), window.addEventListener("keyup", this), window.addEventListener(BxEvent.POINTER_LOCK_REQUESTED, this), window.addEventListener(BxEvent.POINTER_LOCK_EXITED, this), window.addEventListener(BxEvent.XCLOUD_POLLING_MODE_CHANGED, this), BxEventBus.Script.on("dialog.shown", this.onDialogShown);
    var shortcutKey = StreamSettings.findKeyboardShortcut("mkb.toggle");
    if (shortcutKey) {
      var msg = t("press-key-to-toggle-mkb", {
        key: `<b>${KeyHelper.codeToKeyName(shortcutKey)}</b>`
      });
      Toast.show(msg, t("native-mkb"), {
        html: !0
      });
    }
    this.waitForMouseData(!1);
  }
  toggle(force) {
    var setEnable;
    if (typeof force !== "undefined") setEnable = force;else setEnable = !this.enabled;
    if (setEnable) document.documentElement.requestPointerLock();else document.exitPointerLock();
  }
  updateInputConfigurationAsync(enabled) {
    window.BX_EXPOSED.streamSession.updateInputConfigurationAsync({
      enableKeyboardInput: enabled,
      enableMouseInput: enabled,
      enableAbsoluteMouse: !1,
      enableTouchInput: !1
    });
  }
  start() {
    this.resetMouseInput(), this.enabled = !0, this.updateInputConfigurationAsync(!0), window.BX_EXPOSED.stopTakRendering = !0, this.waitForMouseData(!1), Toast.show(t("native-mkb"), t("enabled"), {
      instant: !0
    });
  }
  stop() {
    this.resetMouseInput(), this.enabled = !1, this.updateInputConfigurationAsync(!1), this.waitForMouseData(!0);
  }
  destroy() {
    var _this$pointerClient;
    (_this$pointerClient = this.pointerClient) !== null && _this$pointerClient !== void 0 && _this$pointerClient.stop(), this.stop(), window.removeEventListener("keyup", this), window.removeEventListener(BxEvent.POINTER_LOCK_REQUESTED, this), window.removeEventListener(BxEvent.POINTER_LOCK_EXITED, this), window.removeEventListener(BxEvent.XCLOUD_POLLING_MODE_CHANGED, this), BxEventBus.Script.off("dialog.shown", this.onDialogShown), this.waitForMouseData(!1), document.exitPointerLock();
  }
  handleMouseMove(data) {
    this.sendMouseInput({
      X: data.movementX,
      Y: data.movementY,
      Buttons: this.mouseButtonsPressed,
      WheelX: 0,
      WheelY: 0
    });
  }
  handleMouseClick(data) {
    var pointerButton = data.pointerButton,
      pressed = data.pressed;
    if (pressed) this.mouseButtonsPressed |= pointerButton;else this.mouseButtonsPressed ^= pointerButton;
    this.mouseButtonsPressed = Math.max(0, this.mouseButtonsPressed), this.sendMouseInput({
      X: 0,
      Y: 0,
      Buttons: this.mouseButtonsPressed,
      WheelX: 0,
      WheelY: 0
    });
  }
  handleMouseWheel(data) {
    var vertical = data.vertical,
      horizontal = data.horizontal,
      mouseWheelX = horizontal;
    if (this.mouseHorizontalMultiply && this.mouseHorizontalMultiply !== 1) mouseWheelX *= this.mouseHorizontalMultiply;
    var mouseWheelY = vertical;
    if (this.mouseVerticalMultiply && this.mouseVerticalMultiply !== 1) mouseWheelY *= this.mouseVerticalMultiply;
    return this.sendMouseInput({
      X: 0,
      Y: 0,
      Buttons: this.mouseButtonsPressed,
      WheelX: mouseWheelX,
      WheelY: mouseWheelY
    }), !0;
  }
  setVerticalScrollMultiplier(vertical) {
    this.mouseVerticalMultiply = vertical;
  }
  setHorizontalScrollMultiplier(horizontal) {
    this.mouseHorizontalMultiply = horizontal;
  }
  waitForMouseData(showPopup) {
    this.popup.toggleVisibility(showPopup);
  }
  isEnabled() {
    return this.enabled;
  }
  sendMouseInput(data) {
    var _this$inputChannel;
    data.Type = 0, (_this$inputChannel = this.inputChannel) === null || _this$inputChannel === void 0 ? void 0 : _this$inputChannel.queueMouseInput(data);
  }
  resetMouseInput() {
    this.mouseButtonsPressed = 0, this.sendMouseInput({
      X: 0,
      Y: 0,
      Buttons: 0,
      WheelX: 0,
      WheelY: 0
    });
  }
}
_defineProperty(NativeMkbHandler, "instance", void 0);
_defineProperty(NativeMkbHandler, "isAllowed", () => {
  return STATES.browser.capabilities.emulatedNativeMkb && getGlobalPref("nativeMkb.mode") === "on";
});
function showGamepadToast(gamepad) {
  if (gamepad.id === VIRTUAL_GAMEPAD_ID) return;
  if (gamepad._noToast) return;
  BxLogger.info("Gamepad", gamepad);
  var text = "ðŸŽ®";
  if (getStreamPref("localCoOp.enabled")) text += ` #${gamepad.index + 1}`;
  var gamepadId = gamepad.id.replace(/ \(.*?Vendor: \w+ Product: \w+\)$/, "");
  text += ` - ${gamepadId}`;
  var status;
  if (gamepad.connected) status = (gamepad.vibrationActuator ? "âœ…" : "âŒ") + " " + t("vibration-status");else status = t("disconnected");
  Toast.show(text, status, {
    instant: !1
  });
}
function simplifyGamepadName(name) {
  return name.replace(/\s+\(.*Vendor: ([0-9a-f]{4}) Product: ([0-9a-f]{4})\)$/, " ($1-$2)");
}
function getUniqueGamepadNames() {
  var gamepads = window.navigator.getGamepads(),
    names = [];
  var _iterator5 = _createForOfIteratorHelper(gamepads),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var gamepad = _step5.value;
      if (gamepad !== null && gamepad !== void 0 && gamepad.connected && gamepad.id !== VIRTUAL_GAMEPAD_ID) !names.includes(gamepad.id) && names.push(gamepad.id);
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  return names;
}
function hasGamepad() {
  var gamepads = window.navigator.getGamepads();
  var _iterator6 = _createForOfIteratorHelper(gamepads),
    _step6;
  try {
    for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
      var gamepad = _step6.value;
      if (gamepad !== null && gamepad !== void 0 && gamepad.connected) return !0;
    }
  } catch (err) {
    _iterator6.e(err);
  } finally {
    _iterator6.f();
  }
  return !1;
}
function generateVirtualControllerMapping(index) {
  var override = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return Object.assign({}, {
    GamepadIndex: index,
    A: 0,
    B: 0,
    X: 0,
    Y: 0,
    LeftShoulder: 0,
    RightShoulder: 0,
    LeftTrigger: 0,
    RightTrigger: 0,
    View: 0,
    Menu: 0,
    LeftThumb: 0,
    RightThumb: 0,
    DPadUp: 0,
    DPadDown: 0,
    DPadLeft: 0,
    DPadRight: 0,
    Nexus: 0,
    LeftThumbXAxis: 0,
    LeftThumbYAxis: 0,
    RightThumbXAxis: 0,
    RightThumbYAxis: 0,
    PhysicalPhysicality: 0,
    VirtualPhysicality: 0,
    Dirty: !1,
    Virtual: !1
  }, override);
}
function getGamepadPrompt(gamepadKey) {
  return GamepadKeyName[gamepadKey][1];
}
var XCLOUD_GAMEPAD_KEY_MAPPING = {
  0: "A",
  1: "B",
  2: "X",
  3: "Y",
  12: "DPadUp",
  15: "DPadRight",
  13: "DPadDown",
  14: "DPadLeft",
  4: "LeftShoulder",
  5: "RightShoulder",
  6: "LeftTrigger",
  7: "RightTrigger",
  10: "LeftThumb",
  11: "RightThumb",
  104: "LeftStickAxes",
  204: "RightStickAxes",
  8: "View",
  9: "Menu",
  16: "Nexus",
  17: "Share",
  102: "LeftThumbXAxis",
  103: "LeftThumbXAxis",
  100: "LeftThumbYAxis",
  101: "LeftThumbYAxis",
  202: "RightThumbXAxis",
  203: "RightThumbXAxis",
  200: "RightThumbYAxis",
  201: "RightThumbYAxis"
};
function toXcloudGamepadKey(gamepadKey) {
  return XCLOUD_GAMEPAD_KEY_MAPPING[gamepadKey];
}
var PointerToMouseButton = {
    1: 0,
    2: 2,
    4: 1
  },
  VIRTUAL_GAMEPAD_ID = "Better xCloud Virtual Controller";
class WebSocketMouseDataProvider extends MouseDataProvider {
  constructor() {
    super(...arguments);
    _defineProperty(this, "pointerClient", void 0);
    _defineProperty(this, "isConnected", !1);
  }
  init() {
    this.pointerClient = PointerClient.getInstance(), this.isConnected = !1;
    try {
      this.pointerClient.start(STATES.pointerServerPort, this.mkbHandler), this.isConnected = !0;
    } catch (e) {
      Toast.show("Cannot enable Mouse & Keyboard feature");
    }
  }
  start() {
    this.isConnected && AppInterface.requestPointerCapture();
  }
  stop() {
    this.isConnected && AppInterface.releasePointerCapture();
  }
  destroy() {
    var _this$pointerClient2;
    this.isConnected && ((_this$pointerClient2 = this.pointerClient) === null || _this$pointerClient2 === void 0 ? void 0 : _this$pointerClient2.stop());
  }
}
class PointerLockMouseDataProvider extends MouseDataProvider {
  constructor() {
    super(...arguments);
    _defineProperty(this, "onMouseMoveEvent", e => {
      this.mkbHandler.handleMouseMove({
        movementX: e.movementX,
        movementY: e.movementY
      });
    });
    _defineProperty(this, "onMouseEvent", e => {
      e.preventDefault();
      var data = {
        mouseButton: e.button,
        pressed: e.type === "mousedown"
      };
      this.mkbHandler.handleMouseClick(data);
    });
    _defineProperty(this, "onWheelEvent", e => {
      if (!KeyHelper.getKeyFromEvent(e)) return;
      var data = {
        vertical: e.deltaY,
        horizontal: e.deltaX
      };
      if (this.mkbHandler.handleMouseWheel(data)) e.preventDefault();
    });
    _defineProperty(this, "disableContextMenu", e => e.preventDefault());
  }
  start() {
    window.addEventListener("mousemove", this.onMouseMoveEvent), window.addEventListener("mousedown", this.onMouseEvent), window.addEventListener("mouseup", this.onMouseEvent), window.addEventListener("wheel", this.onWheelEvent, {
      passive: !1
    }), window.addEventListener("contextmenu", this.disableContextMenu);
  }
  stop() {
    document.pointerLockElement && document.exitPointerLock(), window.removeEventListener("mousemove", this.onMouseMoveEvent), window.removeEventListener("mousedown", this.onMouseEvent), window.removeEventListener("mouseup", this.onMouseEvent), window.removeEventListener("wheel", this.onWheelEvent), window.removeEventListener("contextmenu", this.disableContextMenu);
  }
}
class EmulatedMkbHandler extends MkbHandler {
  static getInstance() {
    if (typeof EmulatedMkbHandler.instance === "undefined") if (EmulatedMkbHandler.isAllowed()) EmulatedMkbHandler.instance = new EmulatedMkbHandler();else EmulatedMkbHandler.instance = null;
    return EmulatedMkbHandler.instance;
  }
  static isAllowed() {
    return getGlobalPref("mkb.enabled") && (AppInterface || !UserAgent.isMobile());
  }
  constructor() {
    super();
    _defineProperty(this, "PRESET", void 0);
    _defineProperty(this, "VIRTUAL_GAMEPAD", {
      id: VIRTUAL_GAMEPAD_ID,
      index: 0,
      connected: !1,
      hapticActuators: null,
      mapping: "standard",
      axes: [0, 0, 0, 0],
      buttons: new Array(17).fill(null).map(() => ({
        pressed: !1,
        value: 0
      })),
      timestamp: performance.now(),
      vibrationActuator: null
    });
    _defineProperty(this, "nativeGetGamepads", void 0);
    _defineProperty(this, "xCloudGamepad", generateVirtualControllerMapping(0));
    _defineProperty(this, "initialized", !1);
    _defineProperty(this, "enabled", !1);
    _defineProperty(this, "mouseDataProvider", void 0);
    _defineProperty(this, "isPolling", !1);
    _defineProperty(this, "prevWheelCode", null);
    _defineProperty(this, "wheelStoppedTimeoutId", null);
    _defineProperty(this, "detectMouseStoppedTimeoutId", null);
    _defineProperty(this, "escKeyDownTime", -1);
    _defineProperty(this, "LEFT_STICK_X", []);
    _defineProperty(this, "LEFT_STICK_Y", []);
    _defineProperty(this, "RIGHT_STICK_X", []);
    _defineProperty(this, "RIGHT_STICK_Y", []);
    _defineProperty(this, "popup", void 0);
    _defineProperty(this, "STICK_MAP", {
      102: [this.LEFT_STICK_X, -1],
      103: [this.LEFT_STICK_X, 1],
      100: [this.LEFT_STICK_Y, 1],
      101: [this.LEFT_STICK_Y, -1],
      202: [this.RIGHT_STICK_X, -1],
      203: [this.RIGHT_STICK_X, 1],
      200: [this.RIGHT_STICK_Y, 1],
      201: [this.RIGHT_STICK_Y, -1]
    });
    _defineProperty(this, "isEnabled", () => this.enabled);
    _defineProperty(this, "patchedGetGamepads", () => {
      var gamepads = this.nativeGetGamepads() || [];
      return gamepads[this.VIRTUAL_GAMEPAD.index] = this.VIRTUAL_GAMEPAD, gamepads;
    });
    _defineProperty(this, "getVirtualGamepad", () => this.VIRTUAL_GAMEPAD);
    _defineProperty(this, "vectorLength", (x, y) => Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2)));
    _defineProperty(this, "onKeyboardEvent", e => {
      var isKeyDown = e.type === "keydown";
      if (e.code === "Escape") {
        if (e.preventDefault(), this.enabled && isKeyDown) {
          if (this.escKeyDownTime === -1) this.escKeyDownTime = performance.now();else if (performance.now() - this.escKeyDownTime >= 1000) this.stop();
        } else this.escKeyDownTime = -1;
        return;
      }
      if (!this.isPolling || !this.PRESET) return;
      if (window.BX_STREAM_SETTINGS.xCloudPollingMode !== "none") return;
      var buttonIndex = this.PRESET.mapping[e.code || e.key];
      if (typeof buttonIndex === "undefined") return;
      if (e.repeat) return;
      e.preventDefault(), this.pressButton(buttonIndex, isKeyDown);
    });
    _defineProperty(this, "onMouseStopped", () => {
      if (this.detectMouseStoppedTimeoutId = null, !this.PRESET) return;
      var analog = this.PRESET.mouse["mapTo"] === 1 ? 0 : 1;
      this.updateStick(analog, 0, 0);
    });
    _defineProperty(this, "onPollingModeChanged", e => {
      var move = window.BX_STREAM_SETTINGS.xCloudPollingMode !== "none";
      this.popup.moveOffscreen(move);
    });
    _defineProperty(this, "onDialogShown", () => {
      document.pointerLockElement && document.exitPointerLock();
    });
    _defineProperty(this, "onPointerLockChange", () => {
      if (document.pointerLockElement) this.start();else this.stop();
    });
    _defineProperty(this, "onPointerLockError", e => {
      console.log(e), this.stop();
    });
    _defineProperty(this, "onPointerLockRequested", () => {
      this.start();
    });
    _defineProperty(this, "onPointerLockExited", () => {
      var _this$mouseDataProvid;
      (_this$mouseDataProvid = this.mouseDataProvider) === null || _this$mouseDataProvid === void 0 || _this$mouseDataProvid.stop();
    });
    BxLogger.info(EmulatedMkbHandler.LOG_TAG, "constructor()"), this.nativeGetGamepads = window.navigator.getGamepads.bind(window.navigator), this.popup = MkbPopup.getInstance(), this.popup.attachMkbHandler(this);
  }
  updateStick(stick, x, y) {
    var _window$BX_EXPOSED$in;
    var gamepad = this.xCloudGamepad;
    if (stick === 0) gamepad.LeftThumbXAxis = x, gamepad.LeftThumbYAxis = -y;else gamepad.RightThumbXAxis = x, gamepad.RightThumbYAxis = -y;
    (_window$BX_EXPOSED$in = window.BX_EXPOSED.inputChannel) === null || _window$BX_EXPOSED$in === void 0 || _window$BX_EXPOSED$in.sendGamepadInput(performance.now(), [this.xCloudGamepad]);
  }
  resetXcloudGamepads() {
    var index = getStreamPref("mkb.p1.slot") - 1;
    this.xCloudGamepad = generateVirtualControllerMapping(0, {
      GamepadIndex: getStreamPref("localCoOp.enabled") ? index : 0,
      Dirty: !0
    }), this.VIRTUAL_GAMEPAD.index = index;
  }
  pressButton(buttonIndex, pressed) {
    var _window$BX_EXPOSED$in2;
    var xCloudKey = toXcloudGamepadKey(buttonIndex);
    if (buttonIndex >= 100) {
      var _this$STICK_MAP$butto = _slicedToArray(this.STICK_MAP[buttonIndex], 1),
        valueArr = _this$STICK_MAP$butto[0];
      for (var i = valueArr.length - 1; i >= 0; i--) if (valueArr[i] === buttonIndex) valueArr.splice(i, 1);
      pressed && valueArr.push(buttonIndex);
      var value;
      if (valueArr.length) value = this.STICK_MAP[valueArr[valueArr.length - 1]][1];else value = 0;
      this.xCloudGamepad[xCloudKey] = value;
    } else this.xCloudGamepad[xCloudKey] = pressed ? 1 : 0;
    (_window$BX_EXPOSED$in2 = window.BX_EXPOSED.inputChannel) === null || _window$BX_EXPOSED$in2 === void 0 || _window$BX_EXPOSED$in2.sendGamepadInput(performance.now(), [this.xCloudGamepad]);
  }
  handleMouseClick(data) {
    var mouseButton;
    if (typeof data.mouseButton !== "undefined") mouseButton = data.mouseButton;else if (typeof data.pointerButton !== "undefined") mouseButton = PointerToMouseButton[data.pointerButton];
    var key = {
      code: "Mouse" + mouseButton
    };
    if (!this.PRESET) return;
    var buttonIndex = this.PRESET.mapping[key.code];
    if (typeof buttonIndex === "undefined") return;
    this.pressButton(buttonIndex, data.pressed);
  }
  handleMouseMove(data) {
    var preset = this.PRESET;
    if (!preset) return;
    var mouseMapTo = preset.mouse["mapTo"];
    if (mouseMapTo === 0) return;
    this.detectMouseStoppedTimeoutId && clearTimeout(this.detectMouseStoppedTimeoutId), this.detectMouseStoppedTimeoutId = window.setTimeout(this.onMouseStopped, 50);
    var deadzoneCounterweight = preset.mouse["deadzoneCounterweight"],
      x = data.movementX * preset.mouse["sensitivityX"],
      y = data.movementY * preset.mouse["sensitivityY"],
      length = this.vectorLength(x, y);
    if (length !== 0 && length < deadzoneCounterweight) x *= deadzoneCounterweight / length, y *= deadzoneCounterweight / length;else if (length > 1.1) x *= 1.1 / length, y *= 1.1 / length;
    var analog = mouseMapTo === 1 ? 0 : 1;
    this.updateStick(analog, x, y);
  }
  handleMouseWheel(data) {
    var code = "";
    if (data.vertical < 0) code = "ScrollUp";else if (data.vertical > 0) code = "ScrollDown";else if (data.horizontal < 0) code = "ScrollLeft";else if (data.horizontal > 0) code = "ScrollRight";
    if (!code) return !1;
    if (!this.PRESET) return !1;
    var key = {
        code
      },
      buttonIndex = this.PRESET.mapping[key.code];
    if (typeof buttonIndex === "undefined") return !1;
    if (this.prevWheelCode === null || this.prevWheelCode === key.code) this.wheelStoppedTimeoutId && clearTimeout(this.wheelStoppedTimeoutId), this.pressButton(buttonIndex, !0);
    return this.wheelStoppedTimeoutId = window.setTimeout(() => {
      this.prevWheelCode = null, this.pressButton(buttonIndex, !1);
    }, 20), !0;
  }
  toggle(force) {
    var _this21 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24() {
      var _t7;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.p = _context24.n) {
          case 0:
            if (_this21.initialized) {
              _context24.n = 1;
              break;
            }
            return _context24.a(2);
          case 1:
            if (typeof force !== "undefined") _this21.enabled = force;else _this21.enabled = !_this21.enabled;
            if (!_this21.enabled) {
              _context24.n = 6;
              break;
            }
            _context24.p = 2;
            _context24.n = 3;
            return document.body.requestPointerLock({
              unadjustedMovement: !0
            });
          case 3:
            _context24.n = 5;
            break;
          case 4:
            _context24.p = 4;
            _t7 = _context24.v;
            document.body.requestPointerLock(), console.log(_t7);
          case 5:
            _context24.n = 7;
            break;
          case 6:
            document.pointerLockElement && document.exitPointerLock();
          case 7:
            return _context24.a(2);
        }
      }, _callee24, null, [[2, 4]]);
    }))();
  }
  refreshPresetData() {
    this.PRESET = window.BX_STREAM_SETTINGS.mkbPreset, this.resetXcloudGamepads();
  }
  waitForMouseData(showPopup) {
    this.popup.toggleVisibility(showPopup);
  }
  handleEvent(event) {
    switch (event.type) {
      case BxEvent.POINTER_LOCK_REQUESTED:
        this.onPointerLockRequested();
        break;
      case BxEvent.POINTER_LOCK_EXITED:
        this.onPointerLockExited();
        break;
    }
  }
  init() {
    if (!STATES.browser.capabilities.mkb) {
      this.initialized = !1;
      return;
    }
    if (this.initialized = !0, this.refreshPresetData(), this.enabled = !1, AppInterface) this.mouseDataProvider = new WebSocketMouseDataProvider(this);else this.mouseDataProvider = new PointerLockMouseDataProvider(this);
    if (this.mouseDataProvider.init(), window.addEventListener("keydown", this.onKeyboardEvent), window.addEventListener("keyup", this.onKeyboardEvent), window.addEventListener(BxEvent.XCLOUD_POLLING_MODE_CHANGED, this.onPollingModeChanged), BxEventBus.Script.on("dialog.shown", this.onDialogShown), AppInterface) window.addEventListener(BxEvent.POINTER_LOCK_REQUESTED, this), window.addEventListener(BxEvent.POINTER_LOCK_EXITED, this);else document.addEventListener("pointerlockchange", this.onPointerLockChange), document.addEventListener("pointerlockerror", this.onPointerLockError);
    if (MkbPopup.getInstance().reset(), AppInterface) {
      var shortcutKey = StreamSettings.findKeyboardShortcut("mkb.toggle");
      if (shortcutKey) {
        var msg = t("press-key-to-toggle-mkb", {
          key: `<b>${KeyHelper.codeToKeyName(shortcutKey)}</b>`
        });
        Toast.show(msg, t("native-mkb"), {
          html: !0
        });
      }
      this.waitForMouseData(!1);
    } else this.waitForMouseData(!0);
  }
  destroy() {
    var _this$mouseDataProvid2;
    if (!this.initialized) return;
    if (this.initialized = !1, this.isPolling = !1, this.enabled = !1, this.stop(), this.waitForMouseData(!1), document.exitPointerLock(), window.removeEventListener("keydown", this.onKeyboardEvent), window.removeEventListener("keyup", this.onKeyboardEvent), AppInterface) window.removeEventListener(BxEvent.POINTER_LOCK_REQUESTED, this), window.removeEventListener(BxEvent.POINTER_LOCK_EXITED, this);else document.removeEventListener("pointerlockchange", this.onPointerLockChange), document.removeEventListener("pointerlockerror", this.onPointerLockError);
    window.removeEventListener(BxEvent.XCLOUD_POLLING_MODE_CHANGED, this.onPollingModeChanged), BxEventBus.Script.off("dialog.shown", this.onDialogShown), (_this$mouseDataProvid2 = this.mouseDataProvider) !== null && _this$mouseDataProvid2 !== void 0 && _this$mouseDataProvid2.destroy(), window.removeEventListener(BxEvent.XCLOUD_POLLING_MODE_CHANGED, this.onPollingModeChanged);
  }
  start() {
    var _this$mouseDataProvid3;
    if (!this.enabled) this.enabled = !0, Toast.show(t("virtual-controller"), t("enabled"), {
      instant: !0
    });
    this.isPolling = !0, this.escKeyDownTime = -1, window.BX_EXPOSED.toggleLocalCoOp(getStreamPref("localCoOp.enabled")), this.resetXcloudGamepads(), window.navigator.getGamepads = this.patchedGetGamepads, this.waitForMouseData(!1), (_this$mouseDataProvid3 = this.mouseDataProvider) === null || _this$mouseDataProvid3 === void 0 ? void 0 : _this$mouseDataProvid3.start();
    var virtualGamepad = this.getVirtualGamepad();
    virtualGamepad.connected = !0, virtualGamepad.timestamp = performance.now(), BxEvent.dispatch(window, "gamepadconnected", {
      gamepad: virtualGamepad
    }), window.BX_EXPOSED.stopTakRendering = !0, Toast.show(t("virtual-controller"), t("enabled"), {
      instant: !0
    });
  }
  stop() {
    var _this$mouseDataProvid4;
    this.enabled = !1, this.isPolling = !1, this.escKeyDownTime = -1;
    var virtualGamepad = this.getVirtualGamepad();
    if (virtualGamepad.connected) this.resetXcloudGamepads(), virtualGamepad.connected = !1, virtualGamepad.timestamp = performance.now(), BxEvent.dispatch(window, "gamepaddisconnected", {
      gamepad: virtualGamepad
    }), window.navigator.getGamepads = this.nativeGetGamepads;
    this.waitForMouseData(!0), (_this$mouseDataProvid4 = this.mouseDataProvider) === null || _this$mouseDataProvid4 === void 0 ? void 0 : _this$mouseDataProvid4.stop();
  }
  static setupEvents() {
    if (BxEventBus.Stream.on("state.playing", () => {
      var _STATES$currentStream2, _NativeMkbHandler$get, _EmulatedMkbHandler$g;
      if ((_STATES$currentStream2 = STATES.currentStream.titleInfo) !== null && _STATES$currentStream2 !== void 0 && _STATES$currentStream2.details.hasMkbSupport) (_NativeMkbHandler$get = NativeMkbHandler.getInstance()) === null || _NativeMkbHandler$get === void 0 || _NativeMkbHandler$get.init();else (_EmulatedMkbHandler$g = EmulatedMkbHandler.getInstance()) === null || _EmulatedMkbHandler$g === void 0 || _EmulatedMkbHandler$g.init();
    }), EmulatedMkbHandler.isAllowed()) BxEventBus.Stream.on("mkb.setting.updated", () => {
      var _EmulatedMkbHandler$g2;
      (_EmulatedMkbHandler$g2 = EmulatedMkbHandler.getInstance()) === null || _EmulatedMkbHandler$g2 === void 0 || _EmulatedMkbHandler$g2.refreshPresetData();
    });
  }
}
_defineProperty(EmulatedMkbHandler, "instance", void 0);
_defineProperty(EmulatedMkbHandler, "LOG_TAG", "EmulatedMkbHandler");
class StreamSettings {
  static refreshControllerSettings() {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25() {
      var settings, controllers, shortcutsTable, mappingTable, gamepads, _iterator7, _step7, gamepad, controllerSetting, shortcutsPreset, shortcutsMapping, customizationPreset, customizationData, _t8;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.p = _context25.n) {
          case 0:
            settings = StreamSettings.settings, controllers = {}, shortcutsTable = ControllerShortcutsTable.getInstance(), mappingTable = ControllerCustomizationsTable.getInstance(), gamepads = window.navigator.getGamepads();
            _iterator7 = _createForOfIteratorHelper(gamepads);
            _context25.p = 1;
            _iterator7.s();
          case 2:
            if ((_step7 = _iterator7.n()).done) {
              _context25.n = 8;
              break;
            }
            gamepad = _step7.value;
            if (gamepad !== null && gamepad !== void 0 && gamepad.connected) {
              _context25.n = 3;
              break;
            }
            return _context25.a(3, 7);
          case 3:
            if (!(gamepad.id === VIRTUAL_GAMEPAD_ID)) {
              _context25.n = 4;
              break;
            }
            return _context25.a(3, 7);
          case 4:
            controllerSetting = STORAGE.Stream.getControllerSetting(gamepad.id);
            _context25.n = 5;
            return shortcutsTable.getPreset(controllerSetting.shortcutPresetId);
          case 5:
            shortcutsPreset = _context25.v;
            shortcutsMapping = !shortcutsPreset ? null : shortcutsPreset.data.mapping;
            _context25.n = 6;
            return mappingTable.getPreset(controllerSetting.customizationPresetId);
          case 6:
            customizationPreset = _context25.v;
            customizationData = StreamSettings.convertControllerCustomization(customizationPreset === null || customizationPreset === void 0 ? void 0 : customizationPreset.data);
            controllers[gamepad.id] = {
              shortcuts: shortcutsMapping,
              customization: customizationData
            };
          case 7:
            _context25.n = 2;
            break;
          case 8:
            _context25.n = 10;
            break;
          case 9:
            _context25.p = 9;
            _t8 = _context25.v;
            _iterator7.e(_t8);
          case 10:
            _context25.p = 10;
            _iterator7.f();
            return _context25.f(10);
          case 11:
            settings.controllers = controllers;
            settings.controllerPollingRate = getStreamPref("controller.pollingRate");
            _context25.n = 12;
            return StreamSettings.refreshDeviceVibration();
          case 12:
            return _context25.a(2);
        }
      }, _callee25, null, [[1, 9, 10, 11]]);
    }))();
  }
  static preCalculateControllerRange(obj, target, values) {
    if (values && Array.isArray(values)) {
      var _values = _slicedToArray(values, 2),
        from = _values[0],
        to = _values[1];
      if (from > 1 || to < 100) obj[target] = [from / 100, to / 100];
    }
  }
  static convertControllerCustomization(customization) {
    if (!customization) return null;
    var converted = {
        mapping: {},
        ranges: {},
        vibrationIntensity: 1
      },
      gamepadKey;
    for (gamepadKey in customization.mapping) {
      var gamepadStr = toXcloudGamepadKey(gamepadKey);
      if (!gamepadStr) continue;
      var mappedKey = customization.mapping[gamepadKey];
      if (typeof mappedKey === "number") converted.mapping[gamepadStr] = toXcloudGamepadKey(mappedKey);else converted.mapping[gamepadStr] = !1;
    }
    return StreamSettings.preCalculateControllerRange(converted.ranges, "LeftTrigger", customization.settings.leftTriggerRange), StreamSettings.preCalculateControllerRange(converted.ranges, "RightTrigger", customization.settings.rightTriggerRange), StreamSettings.preCalculateControllerRange(converted.ranges, "LeftThumb", customization.settings.leftStickDeadzone), StreamSettings.preCalculateControllerRange(converted.ranges, "RightThumb", customization.settings.rightStickDeadzone), converted.vibrationIntensity = customization.settings.vibrationIntensity / 100, converted;
  }
  static refreshDeviceVibration() {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26() {
      var mode, intensity;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.n) {
          case 0:
            if (STATES.browser.capabilities.deviceVibration) {
              _context26.n = 1;
              break;
            }
            return _context26.a(2);
          case 1:
            mode = getStreamPref("deviceVibration.mode"), intensity = 0;
            if (mode === "on" || mode === "auto" && !hasGamepad()) intensity = getStreamPref("deviceVibration.intensity") / 100;
            StreamSettings.settings.deviceVibrationIntensity = intensity, BxEventBus.Stream.emit("deviceVibration.updated", {});
          case 2:
            return _context26.a(2);
        }
      }, _callee26);
    }))();
  }
  static refreshMkbSettings() {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27() {
      var settings, presetId, orgPresetData, converted, key, buttonIndex, _iterator8, _step8, keyName, mouse, _t9, _t0;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.n) {
          case 0:
            settings = StreamSettings.settings;
            presetId = getStreamPref("mkb.p1.preset.mappingId");
            _context27.n = 1;
            return MkbMappingPresetsTable.getInstance().getPreset(presetId);
          case 1:
            orgPresetData = _context27.v.data;
            converted = {
              mapping: {},
              mouse: Object.assign({}, orgPresetData.mouse)
            };
            _t9 = _regeneratorKeys(orgPresetData.mapping);
          case 2:
            if ((_t0 = _t9()).done) {
              _context27.n = 4;
              break;
            }
            key = _t0.value;
            buttonIndex = parseInt(key);
            if (orgPresetData.mapping[buttonIndex]) {
              _context27.n = 3;
              break;
            }
            return _context27.a(3, 2);
          case 3:
            _iterator8 = _createForOfIteratorHelper(orgPresetData.mapping[buttonIndex]);
            try {
              for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                keyName = _step8.value;
                if (typeof keyName === "string") converted.mapping[keyName] = buttonIndex;
              }
            } catch (err) {
              _iterator8.e(err);
            } finally {
              _iterator8.f();
            }
            _context27.n = 2;
            break;
          case 4:
            mouse = converted.mouse;
            mouse["sensitivityX"] *= 0.001, mouse["sensitivityY"] *= 0.001, mouse["deadzoneCounterweight"] *= 0.01, settings.mkbPreset = converted, BxEventBus.Stream.emit("mkb.setting.updated", {});
          case 5:
            return _context27.a(2);
        }
      }, _callee27);
    }))();
  }
  static refreshKeyboardShortcuts() {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28() {
      var settings, presetId, orgPresetData, converted, action, info, key;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.n) {
          case 0:
            settings = StreamSettings.settings, presetId = getStreamPref("keyboardShortcuts.preset.inGameId");
            if (!(presetId === 0)) {
              _context28.n = 1;
              break;
            }
            settings.keyboardShortcuts = null, BxEventBus.Stream.emit("keyboardShortcuts.updated", {});
            return _context28.a(2);
          case 1:
            _context28.n = 2;
            return KeyboardShortcutsTable.getInstance().getPreset(presetId);
          case 2:
            orgPresetData = _context28.v.data.mapping;
            converted = {};
            for (action in orgPresetData) {
              info = orgPresetData[action], key = `${info.code}:${info.modifiers || 0}`;
              converted[key] = action;
            }
            settings.keyboardShortcuts = converted, BxEventBus.Stream.emit("keyboardShortcuts.updated", {});
          case 3:
            return _context28.a(2);
        }
      }, _callee28);
    }))();
  }
  static refreshAllSettings() {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29() {
      return _regenerator().w(function (_context29) {
        while (1) switch (_context29.n) {
          case 0:
            window.BX_STREAM_SETTINGS = StreamSettings.settings;
            _context29.n = 1;
            return StreamSettings.refreshControllerSettings();
          case 1:
            _context29.n = 2;
            return StreamSettings.refreshMkbSettings();
          case 2:
            _context29.n = 3;
            return StreamSettings.refreshKeyboardShortcuts();
          case 3:
            return _context29.a(2);
        }
      }, _callee29);
    }))();
  }
  static findKeyboardShortcut(targetAction) {
    var shortcuts = StreamSettings.settings.keyboardShortcuts;
    for (var codeStr in shortcuts) if (shortcuts[codeStr] === targetAction) return KeyHelper.parseFullKeyCode(codeStr);
    return null;
  }
  static setup() {
    var listener = () => {
      StreamSettings.refreshControllerSettings();
    };
    window.addEventListener("gamepadconnected", listener), window.addEventListener("gamepaddisconnected", listener), StreamSettings.refreshAllSettings();
  }
}
_defineProperty(StreamSettings, "settings", {
  settings: {},
  xCloudPollingMode: "all",
  deviceVibrationIntensity: 0,
  controllerPollingRate: 4,
  controllers: {},
  mkbPreset: null,
  keyboardShortcuts: {}
});
class BxNumberStepper extends HTMLInputElement {
  constructor() {
    super(...arguments);
    _defineProperty(this, "intervalId", null);
    _defineProperty(this, "isHolding", void 0);
    _defineProperty(this, "controlValue", void 0);
    _defineProperty(this, "controlMin", void 0);
    _defineProperty(this, "controlMax", void 0);
    _defineProperty(this, "uiMin", void 0);
    _defineProperty(this, "uiMax", void 0);
    _defineProperty(this, "steps", void 0);
    _defineProperty(this, "options", void 0);
    _defineProperty(this, "onChange", void 0);
    _defineProperty(this, "$text", void 0);
    _defineProperty(this, "$btnInc", void 0);
    _defineProperty(this, "$btnDec", void 0);
    _defineProperty(this, "$range", void 0);
    _defineProperty(this, "onRangeInput", void 0);
    _defineProperty(this, "onClick", void 0);
    _defineProperty(this, "onPointerUp", void 0);
    _defineProperty(this, "onPointerDown", void 0);
    _defineProperty(this, "setValue", void 0);
    _defineProperty(this, "normalizeValue", void 0);
  }
  static create(key, value, min, max) {
    var options = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
    var onChange = arguments.length > 5 ? arguments[5] : undefined;
    options = options || {}, options.suffix = options.suffix || "", options.disabled = !!options.disabled, options.hideSlider = !!options.hideSlider;
    var $text,
      $btnInc,
      $btnDec,
      $range,
      self = CE("div", {
        class: "bx-number-stepper",
        id: `bx_setting_${escapeCssSelector(key)}`
      }, CE("div", !1, $btnDec = CE("button", {
        _dataset: {
          type: "dec"
        },
        type: "button",
        class: options.hideSlider ? "bx-focusable" : "",
        tabindex: options.hideSlider ? 0 : -1
      }, "-"), $text = CE("span"), $btnInc = CE("button", {
        _dataset: {
          type: "inc"
        },
        type: "button",
        class: options.hideSlider ? "bx-focusable" : "",
        tabindex: options.hideSlider ? 0 : -1
      }, "+")));
    if (self.$text = $text, self.$btnInc = $btnInc, self.$btnDec = $btnDec, self.onChange = onChange, self.onRangeInput = BxNumberStepper.onRangeInput.bind(self), self.onClick = BxNumberStepper.onClick.bind(self), self.onPointerUp = BxNumberStepper.onPointerUp.bind(self), self.onPointerDown = BxNumberStepper.onPointerDown.bind(self), self.controlMin = min, self.controlMax = max, self.isHolding = !1, self.options = options, self.uiMin = options.reverse ? -max : min, self.uiMax = options.reverse ? -min : max, self.steps = Math.max(options.steps || 1, 1), BxNumberStepper.setValue.call(self, value), options.disabled) return $btnInc.disabled = !0, $btnInc.classList.add("bx-inactive"), $btnDec.disabled = !0, $btnDec.classList.add("bx-inactive"), self.disabled = !0, self;
    if ($range = CE("input", {
      id: `bx_inp_setting_${key}`,
      type: "range",
      min: self.uiMin,
      max: self.uiMax,
      value: options.reverse ? -value : value,
      step: self.steps,
      tabindex: 0
    }), self.$range = $range, options.hideSlider && $range.classList.add("bx-gone"), self.addEventListener("input", self.onRangeInput), self.appendChild($range), options.ticks || options.exactTicks) {
      var markersId = `markers-${key}`,
        $markers = CE("datalist", {
          id: markersId
        });
      if ($range.setAttribute("list", markersId), options.exactTicks) {
        var start = Math.max(Math.floor(min / options.exactTicks), 1) * options.exactTicks;
        if (start === min) start += options.exactTicks;
        for (var i = start; i < max; i += options.exactTicks) $markers.appendChild(CE("option", {
          value: options.reverse ? -i : i
        }));
      } else for (var _i3 = self.uiMin + options.ticks; _i3 < self.uiMax; _i3 += options.ticks) $markers.appendChild(CE("option", {
        value: _i3
      }));
      self.appendChild($markers);
    }
    return BxNumberStepper.updateButtonsVisibility.call(self), self.addEventListener("click", self.onClick), self.addEventListener("pointerdown", self.onPointerDown), self.addEventListener("contextmenu", BxNumberStepper.onContextMenu), setNearby(self, {
      focus: options.hideSlider ? $btnInc : $range
    }), Object.defineProperty(self, "value", {
      get() {
        return self.controlValue;
      },
      set(value2) {
        BxNumberStepper.setValue.call(self, value2);
      }
    }), Object.defineProperty(self, "disabled", {
      get() {
        return $range.disabled;
      },
      set(value2) {
        $btnDec.disabled = value2, $btnInc.disabled = value2, $range.disabled = value2;
      }
    }), self;
  }
  static setValue(value) {
    if (this.controlValue = BxNumberStepper.normalizeValue.call(this, value), this.$text.textContent = BxNumberStepper.updateTextValue.call(this), this.$range) this.$range.value = (this.options.reverse ? -this.controlValue : this.controlValue).toString();
    BxNumberStepper.updateButtonsVisibility.call(this);
  }
  static normalizeValue(value) {
    return value = parseInt(value), value = Math.max(this.controlMin, value), value = Math.min(this.controlMax, value), value;
  }
  static onRangeInput(e) {
    var value = parseInt(e.target.value);
    if (this.options.reverse) value *= -1;
    if (BxNumberStepper.setValue.call(this, value), BxNumberStepper.updateButtonsVisibility.call(this), !e.ignoreOnChange && this.onChange) this.onChange(e, value);
  }
  static onClick(e) {
    if (e.preventDefault(), this.isHolding) return;
    var $btn = e.target.closest("button");
    $btn && BxNumberStepper.buttonPressed.call(this, e, $btn), BxNumberStepper.clearIntervalId.call(this), this.isHolding = !1;
  }
  static onPointerDown(e) {
    BxNumberStepper.clearIntervalId.call(this);
    var $btn = e.target.closest("button");
    if (!$btn) return;
    this.isHolding = !0, e.preventDefault(), this.intervalId = window.setInterval(e2 => {
      BxNumberStepper.buttonPressed.call(this, e2, $btn);
    }, 200), window.addEventListener("pointerup", this.onPointerUp, {
      once: !0
    }), window.addEventListener("pointercancel", this.onPointerUp, {
      once: !0
    });
  }
  static onPointerUp(e) {
    BxNumberStepper.clearIntervalId.call(this), this.isHolding = !1;
  }
  static onContextMenu(e) {
    e.preventDefault();
  }
  static updateTextValue() {
    var value = this.controlValue,
      textContent = null;
    if (this.options.customTextValue) textContent = this.options.customTextValue(value, this.controlMin, this.controlMax);
    if (textContent === null) textContent = value.toString() + this.options.suffix;
    return textContent;
  }
  static buttonPressed(e, $btn) {
    BxNumberStepper.change.call(this, $btn.dataset.type);
  }
  static change(direction) {
    var value = this.controlValue;
    if (value = this.options.reverse ? -value : value, direction === "dec") value = Math.max(this.uiMin, value - this.steps);else value = Math.min(this.uiMax, value + this.steps);
    value = this.options.reverse ? -value : value, BxNumberStepper.setValue.call(this, value), BxNumberStepper.updateButtonsVisibility.call(this), this.onChange && this.onChange(null, this.controlValue);
  }
  static clearIntervalId() {
    this.intervalId && clearInterval(this.intervalId), this.intervalId = null;
  }
  static updateButtonsVisibility() {
    if (this.$btnDec.classList.toggle("bx-inactive", this.controlValue === this.uiMin), this.$btnInc.classList.toggle("bx-inactive", this.controlValue === this.uiMax), this.controlValue === this.uiMin || this.controlValue === this.uiMax) BxNumberStepper.clearIntervalId.call(this);
  }
}
class SettingElement {
  static renderOptions(key, setting, currentValue, onChange) {
    var $control = CE("select", {
        tabindex: 0
      }),
      $parent;
    if (setting.optionsGroup) $parent = CE("optgroup", {
      label: setting.optionsGroup
    }), $control.appendChild($parent);else $parent = $control;
    for (var value in setting.options) {
      var label = setting.options[value],
        $option = CE("option", {
          value
        }, label);
      $parent.appendChild($option);
    }
    return $control.value = currentValue, onChange && $control.addEventListener("input", e => {
      var target = e.target,
        value = setting.type && setting.type === "number" ? parseInt(target.value) : target.value;
      !e.ignoreOnChange && onChange(e, value);
    }), $control.setValue = value => {
      $control.value = value;
    }, $control;
  }
  static renderMultipleOptions(key, setting, currentValue, onChange) {
    var params = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
    var $control = CE("select", {
        multiple: !0,
        tabindex: 0
      }),
      totalOptions = Object.keys(setting.multipleOptions).length,
      size = params.size ? Math.min(params.size, totalOptions) : totalOptions;
    $control.setAttribute("size", size.toString());
    for (var value in setting.multipleOptions) {
      var label = setting.multipleOptions[value],
        $option = CE("option", {
          value
        }, label);
      $option.selected = currentValue.indexOf(value) > -1, $option.addEventListener("mousedown", function (e) {
        e.preventDefault();
        var target = e.target;
        target.selected = !target.selected;
        var $parent = target.parentElement;
        $parent.focus(), BxEvent.dispatch($parent, "input");
      }), $control.appendChild($option);
    }
    return $control.addEventListener("mousedown", function (e) {
      var self = this,
        orgScrollTop = self.scrollTop;
      window.setTimeout(() => self.scrollTop = orgScrollTop, 0);
    }), $control.addEventListener("mousemove", e => e.preventDefault()), onChange && $control.addEventListener("input", e => {
      var target = e.target,
        values = Array.from(target.selectedOptions).map(i => i.value);
      !e.ignoreOnChange && onChange(e, values);
    }), Object.defineProperty($control, "value", {
      get() {
        return Array.from($control.options).filter(option => option.selected).map(option => option.value);
      },
      set(value) {
        var values = value.split(",");
        Array.from($control.options).forEach(option => {
          option.selected = values.includes(option.value);
        });
      }
    }), $control;
  }
  static renderCheckbox(key, setting, currentValue, onChange) {
    var $control = CE("input", {
      type: "checkbox",
      tabindex: 0
    });
    return $control.checked = currentValue, onChange && $control.addEventListener("input", e => {
      !e.ignoreOnChange && onChange(e, e.target.checked);
    }), $control.setValue = value => {
      $control.checked = !!value;
    }, $control;
  }
  static renderNumberStepper(key, setting, value, onChange) {
    var options = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
    return BxNumberStepper.create(key, value, setting.min, setting.max, options, onChange);
  }
  static render(type, key, setting, currentValue, onChange, options) {
    var method = SettingElement.METHOD_MAP[type],
      $control = method(...Array.from(arguments).slice(1));
    if (type !== "number-stepper") $control.id = `bx_setting_${escapeCssSelector(key)}`;
    if (type === "options" || type === "multiple-options") $control.name = $control.id;
    return $control;
  }
  static fromPref(key, onChange) {
    var overrideParams = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var _getPrefInfo = getPrefInfo(key),
      definition = _getPrefInfo.definition,
      storage = _getPrefInfo.storage;
    if (!definition) return null;
    var currentValue = storage.getSetting(key),
      type;
    if ("options" in definition) type = "options";else if ("multipleOptions" in definition) type = "multiple-options";else if (typeof definition.default === "number") type = "number-stepper";else type = "checkbox";
    var params = {};
    if ("params" in definition) params = Object.assign(overrideParams, definition.params || {});
    if (params.disabled) currentValue = definition.default;
    return SettingElement.render(type, key, definition, currentValue, (e, value) => {
      if (isGlobalPref(key)) setGlobalPref(key, value, "ui");else {
        var id = SettingsManager.getInstance().getTargetGameId();
        setGamePref(id, key, value, "ui");
      }
      onChange && onChange(e, value);
    }, params);
  }
}
_SettingElement = SettingElement;
_defineProperty(SettingElement, "METHOD_MAP", {
  options: _SettingElement.renderOptions,
  "multiple-options": _SettingElement.renderMultipleOptions,
  "number-stepper": _SettingElement.renderNumberStepper,
  checkbox: _SettingElement.renderCheckbox
});
class BxSelectElement extends HTMLSelectElement {
  constructor() {
    super(...arguments);
    _defineProperty(this, "isControllerFriendly", void 0);
    _defineProperty(this, "optionsList", void 0);
    _defineProperty(this, "indicatorsList", void 0);
    _defineProperty(this, "$indicators", void 0);
    _defineProperty(this, "visibleIndex", void 0);
    _defineProperty(this, "isMultiple", void 0);
    _defineProperty(this, "$select", void 0);
    _defineProperty(this, "$btnNext", void 0);
    _defineProperty(this, "$btnPrev", void 0);
    _defineProperty(this, "$label", void 0);
    _defineProperty(this, "$checkBox", void 0);
  }
  static create($select) {
    var forceFriendly = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    var isControllerFriendly = forceFriendly || getGlobalPref("ui.controllerFriendly");
    if ($select.multiple && !isControllerFriendly) return $select.classList.add("bx-select"), $select;
    $select.removeAttribute("tabindex");
    var $wrapper = CE("div", {
      class: "bx-select",
      _dataset: {
        controllerFriendly: isControllerFriendly
      }
    });
    if ($select.classList.contains("bx-full-width")) $wrapper.classList.add("bx-full-width");
    var $content,
      self = $wrapper;
    self.isControllerFriendly = isControllerFriendly, self.isMultiple = $select.multiple, self.visibleIndex = $select.selectedIndex, self.$select = $select, self.optionsList = Array.from($select.querySelectorAll("option")), self.$indicators = CE("div", {
      class: "bx-select-indicators"
    }), self.indicatorsList = [];
    var $btnPrev, $btnNext;
    if (isControllerFriendly) {
      $btnPrev = createButton({
        label: "<",
        style: 64
      }), $btnNext = createButton({
        label: ">",
        style: 64
      }), setNearby($wrapper, {
        orientation: "horizontal",
        focus: $btnNext
      }), self.$btnNext = $btnNext, self.$btnPrev = $btnPrev;
      var boundOnPrevNext = BxSelectElement.onPrevNext.bind(self);
      $btnPrev.addEventListener("click", boundOnPrevNext), $btnNext.addEventListener("click", boundOnPrevNext);
    } else $select.addEventListener("change", e => {
      self.visibleIndex = $select.selectedIndex, BxSelectElement.resetIndicators.call(self), BxSelectElement.render.call(self);
    });
    if (self.isMultiple) $content = CE("button", {
      class: "bx-select-value bx-focusable",
      tabindex: 0
    }, CE("div", !1, self.$checkBox = CE("input", {
      type: "checkbox"
    }), self.$label = CE("span", !1, "")), self.$indicators), $content.addEventListener("click", e => {
      self.$checkBox.click();
    }), self.$checkBox.addEventListener("input", e => {
      var $option = BxSelectElement.getOptionAtIndex.call(self, self.visibleIndex);
      $option && ($option.selected = e.target.checked), BxEvent.dispatch($select, "input");
    });else $content = CE("div", !1, self.$label = CE("label", {
      for: $select.id + "_checkbox"
    }, ""), self.$indicators);
    return $select.addEventListener("input", BxSelectElement.render.bind(self)), new MutationObserver((mutationList, observer2) => {
      mutationList.forEach(mutation => {
        if (mutation.type === "childList" || mutation.type === "attributes") self.visibleIndex = $select.selectedIndex, self.optionsList = Array.from($select.querySelectorAll("option")), BxSelectElement.resetIndicators.call(self), BxSelectElement.render.call(self);
      });
    }).observe($select, {
      subtree: !0,
      childList: !0,
      attributes: !0
    }), self.append($select, $btnPrev || "", $content, $btnNext || ""), BxSelectElement.resetIndicators.call(self), BxSelectElement.render.call(self), Object.defineProperty(self, "value", {
      get() {
        return $select.value;
      },
      set(value) {
        self.optionsList = Array.from($select.querySelectorAll("option")), $select.value = value, self.visibleIndex = $select.selectedIndex, BxSelectElement.resetIndicators.call(self), BxSelectElement.render.call(self);
      }
    }), Object.defineProperty(self, "disabled", {
      get() {
        return $select.disabled;
      },
      set(value) {
        $select.disabled = value;
      }
    }), self.addEventListener = function () {
      $select.addEventListener.apply($select, arguments);
    }, self.removeEventListener = function () {
      $select.removeEventListener.apply($select, arguments);
    }, self.dispatchEvent = function () {
      return $select.dispatchEvent.apply($select, arguments);
    }, self.appendChild = function (node) {
      return $select.appendChild(node), node;
    }, self;
  }
  static resetIndicators() {
    var optionsList = this.optionsList,
      indicatorsList = this.indicatorsList,
      $indicators = this.$indicators,
      targetSize = optionsList.length;
    if (indicatorsList.length > targetSize) while (indicatorsList.length > targetSize) {
      var _indicatorsList$pop;
      (_indicatorsList$pop = indicatorsList.pop()) === null || _indicatorsList$pop === void 0 || _indicatorsList$pop.remove();
    } else if (indicatorsList.length < targetSize) while (indicatorsList.length < targetSize) {
      var $indicator = CE("span", {});
      indicatorsList.push($indicator), $indicators.appendChild($indicator);
    }
    var _iterator9 = _createForOfIteratorHelper(indicatorsList),
      _step9;
    try {
      for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
        var _$indicator = _step9.value;
        clearDataSet(_$indicator);
      }
    } catch (err) {
      _iterator9.e(err);
    } finally {
      _iterator9.f();
    }
    $indicators.classList.toggle("bx-invisible", targetSize <= 1);
  }
  static getOptionAtIndex(index) {
    return this.optionsList[index];
  }
  static render(e) {
    var $label = this.$label,
      $btnNext = this.$btnNext,
      $btnPrev = this.$btnPrev,
      $checkBox = this.$checkBox,
      optionsList = this.optionsList,
      indicatorsList = this.indicatorsList;
    if (e && e.manualTrigger) this.visibleIndex = this.$select.selectedIndex;
    this.visibleIndex = BxSelectElement.normalizeIndex.call(this, this.visibleIndex);
    var $option = BxSelectElement.getOptionAtIndex.call(this, this.visibleIndex),
      content = "";
    if ($option) {
      var $parent = $option.parentElement,
        hasLabel = $parent instanceof HTMLOptGroupElement || this.$select.querySelector("optgroup");
      if (content = $option.dataset.label || $option.textContent || "", content && hasLabel) {
        var groupLabel = $parent instanceof HTMLOptGroupElement ? $parent.label : " ";
        $label.innerHTML = "";
        var fragment = document.createDocumentFragment();
        fragment.appendChild(CE("span", !1, groupLabel)), fragment.appendChild(document.createTextNode(content)), $label.appendChild(fragment);
      } else $label.textContent = content;
    } else $label.textContent = content;
    if ($label.classList.toggle("bx-line-through", $option && $option.disabled), this.isMultiple) $checkBox.checked = ($option === null || $option === void 0 ? void 0 : $option.selected) || !1, $checkBox.classList.toggle("bx-gone", !content);
    var disableButtons = optionsList.length <= 1;
    $btnPrev !== null && $btnPrev !== void 0 && $btnPrev.classList.toggle("bx-gone", disableButtons), $btnNext === null || $btnNext === void 0 ? void 0 : $btnNext.classList.toggle("bx-gone", disableButtons);
    for (var i = 0; i < optionsList.length; i++) {
      var $option2 = optionsList[i],
        $indicator = indicatorsList[i];
      if (!$option2 || !$indicator) continue;
      if (clearDataSet($indicator), $option2.selected) $indicator.dataset.selected = "true";
      if ($option2.index === this.visibleIndex) $indicator.dataset.highlighted = "true";
    }
  }
  static normalizeIndex(index) {
    return Math.min(Math.max(index, 0), this.optionsList.length - 1);
  }
  static onPrevNext(e) {
    if (!e.target) return;
    var $btnNext = this.$btnNext,
      $select = this.$select,
      isMultiple = this.isMultiple,
      currentIndex = this.visibleIndex,
      newIndex = e.target.closest("button") === $btnNext ? currentIndex + 1 : currentIndex - 1;
    if (newIndex > this.optionsList.length - 1) newIndex = 0;else if (newIndex < 0) newIndex = this.optionsList.length - 1;
    if (newIndex = BxSelectElement.normalizeIndex.call(this, newIndex), this.visibleIndex = newIndex, !isMultiple && newIndex !== currentIndex) $select.selectedIndex = newIndex;
    if (isMultiple) BxSelectElement.render.call(this);else BxEvent.dispatch($select, "input");
  }
}
class XboxApi {
  static getProductTitle(xboxTitleId) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30() {
      var title, url, _t1;
      return _regenerator().w(function (_context30) {
        while (1) switch (_context30.p = _context30.n) {
          case 0:
            if (!(xboxTitleId = xboxTitleId.toString(), XboxApi.CACHED_TITLES[xboxTitleId])) {
              _context30.n = 1;
              break;
            }
            return _context30.a(2, XboxApi.CACHED_TITLES[xboxTitleId]);
          case 1:
            _context30.p = 1;
            url = `https://displaycatalog.mp.microsoft.com/v7.0/products/lookup?market=US&languages=en&value=${xboxTitleId}&alternateId=XboxTitleId&fieldsTemplate=browse`;
            _context30.n = 2;
            return NATIVE_FETCH(url);
          case 2:
            _context30.n = 3;
            return _context30.v.json();
          case 3:
            title = _context30.v.Products[0].LocalizedProperties[0].ProductTitle;
            _context30.n = 5;
            break;
          case 4:
            _context30.p = 4;
            _t1 = _context30.v;
            title = "Unknown Game #" + xboxTitleId;
          case 5:
            return _context30.a(2, (XboxApi.CACHED_TITLES[xboxTitleId] = title, title));
        }
      }, _callee30, null, [[1, 4]]);
    }))();
  }
}
_defineProperty(XboxApi, "CACHED_TITLES", {});
class SettingsManager {
  constructor() {
    _defineProperty(this, "$streamSettingsSelection", void 0);
    _defineProperty(this, "$tips", void 0);
    _defineProperty(this, "playingGameId", -1);
    _defineProperty(this, "targetGameId", -1);
    _defineProperty(this, "SETTINGS", {
      "localCoOp.enabled": {
        onChange: () => {
          BxExposed.toggleLocalCoOp(getStreamPref("localCoOp.enabled"));
        }
      },
      "deviceVibration.mode": {
        onChange: StreamSettings.refreshControllerSettings
      },
      "deviceVibration.intensity": {
        onChange: StreamSettings.refreshControllerSettings
      },
      "controller.pollingRate": {
        onChange: StreamSettings.refreshControllerSettings
      },
      "controller.settings": {
        onChange: StreamSettings.refreshControllerSettings
      },
      "nativeMkb.scroll.sensitivityX": {
        onChange: () => {
          var _NativeMkbHandler$get2;
          var value = getStreamPref("nativeMkb.scroll.sensitivityX");
          (_NativeMkbHandler$get2 = NativeMkbHandler.getInstance()) === null || _NativeMkbHandler$get2 === void 0 || _NativeMkbHandler$get2.setHorizontalScrollMultiplier(value / 100);
        }
      },
      "nativeMkb.scroll.sensitivityY": {
        onChange: () => {
          var _NativeMkbHandler$get3;
          var value = getStreamPref("nativeMkb.scroll.sensitivityY");
          (_NativeMkbHandler$get3 = NativeMkbHandler.getInstance()) === null || _NativeMkbHandler$get3 === void 0 || _NativeMkbHandler$get3.setVerticalScrollMultiplier(value / 100);
        }
      },
      "video.player.type": {
        onChange: updateVideoPlayer,
        onChangeUi: onChangeVideoPlayerType
      },
      "video.player.powerPreference": {
        onChange: () => {
          if (!STATES.currentStream.streamPlayerManager) return;
          updateVideoPlayer();
        }
      },
      "video.processing": {
        onChange: updateVideoPlayer,
        onChangeUi: onChangeVideoPlayerType
      },
      "video.processing.mode": {
        onChange: updateVideoPlayer
      },
      "video.processing.sharpness": {
        onChange: updateVideoPlayer
      },
      "video.maxFps": {
        onChange: () => {
          var value = getStreamPref("video.maxFps");
          limitVideoPlayerFps(value);
        }
      },
      "video.ratio": {
        onChange: updateVideoPlayer
      },
      "video.brightness": {
        onChange: updateVideoPlayer
      },
      "video.contrast": {
        onChange: updateVideoPlayer
      },
      "video.saturation": {
        onChange: updateVideoPlayer
      },
      "video.position": {
        onChange: updateVideoPlayer
      },
      "audio.volume": {
        onChange: () => {
          var value = getStreamPref("audio.volume");
          SoundShortcut.setGainNodeVolume(value);
        }
      },
      "stats.items": {
        onChange: StreamStats.refreshStyles
      },
      "stats.quickGlance.enabled": {
        onChange: () => {
          if (!getStreamPref("stats.quickGlance.enabled")) StreamStats.getInstance().stop(!0);
        }
      },
      "stats.position": {
        onChange: StreamStats.refreshStyles
      },
      "stats.textSize": {
        onChange: StreamStats.refreshStyles
      },
      "stats.opacity.all": {
        onChange: StreamStats.refreshStyles
      },
      "stats.opacity.background": {
        onChange: StreamStats.refreshStyles
      },
      "stats.colors": {
        onChange: StreamStats.refreshStyles
      },
      "mkb.p1.preset.mappingId": {
        onChange: StreamSettings.refreshMkbSettings
      },
      "mkb.p1.slot": {
        onChange: () => {
          var _EmulatedMkbHandler$g3;
          (_EmulatedMkbHandler$g3 = EmulatedMkbHandler.getInstance()) === null || _EmulatedMkbHandler$g3 === void 0 || _EmulatedMkbHandler$g3.resetXcloudGamepads();
        }
      },
      "keyboardShortcuts.preset.inGameId": {
        onChange: StreamSettings.refreshKeyboardShortcuts
      }
    });
    BxEventBus.Stream.on("setting.changed", data => {
      if (isStreamPref(data.settingKey)) this.updateStreamElement(data.settingKey);
    }), BxEventBus.Stream.on("gameSettings.switched", _ref3 => {
      var id = _ref3.id;
      this.switchGameSettings(id);
    }), this.renderStreamSettingsSelection();
  }
  updateStreamElement(key, onChanges, onChangeUis) {
    var info = this.SETTINGS[key];
    if (info.onChangeUi) if (onChangeUis) onChangeUis.add(info.onChangeUi);else info.onChangeUi();
    if (info.onChange && STATES.isPlaying) if (onChanges) onChanges.add(info.onChange);else info.onChange();
    var $elm = info.$element;
    if (!$elm) return;
    var value = getGamePref(this.targetGameId, key, !0);
    if ("setValue" in $elm) $elm.setValue(value);else $elm.value = value.toString();
    this.updateDataset($elm, key);
  }
  switchGameSettings(id) {
    if (setGameIdPref(id), this.targetGameId === id) return;
    var onChanges = new Set(),
      onChangeUis = new Set(),
      oldGameId = this.targetGameId;
    this.targetGameId = id;
    var key;
    for (key in this.SETTINGS) {
      if (!isStreamPref(key)) continue;
      var oldValue = getGamePref(oldGameId, key, !0),
        newValue = getGamePref(this.targetGameId, key, !0);
      if (oldValue === newValue) continue;
      this.updateStreamElement(key, onChanges, onChangeUis);
    }
    onChangeUis.forEach(fn => fn && fn()), onChanges.forEach(fn => fn && fn()), this.$tips.classList.toggle("bx-gone", id < 0);
  }
  setElement(pref, $elm) {
    if (!this.SETTINGS[pref]) this.SETTINGS[pref] = {};
    this.updateDataset($elm, pref), this.SETTINGS[pref].$element = $elm;
  }
  getElement(pref, params) {
    if (!this.SETTINGS[pref]) this.SETTINGS[pref] = {};
    var $elm = this.SETTINGS[pref].$element;
    if (!$elm) $elm = SettingElement.fromPref(pref, null, params), this.SETTINGS[pref].$element = $elm;
    return this.updateDataset($elm, pref), $elm;
  }
  hasElement(pref) {
    var _this$SETTINGS$pref;
    return !!((_this$SETTINGS$pref = this.SETTINGS[pref]) !== null && _this$SETTINGS$pref !== void 0 && _this$SETTINGS$pref.$element);
  }
  updateDataset($elm, pref) {
    if (this.targetGameId === this.playingGameId && hasGamePref(this.playingGameId, pref)) $elm.dataset.override = "true";else delete $elm.dataset.override;
  }
  renderStreamSettingsSelection() {
    var _this22 = this;
    this.$tips = CE("p", {
      class: "bx-gone"
    }, `â‡ ï¼± âŸ¶: ${t("reset-highlighted-setting")}`);
    var $select = BxSelectElement.create(CE("select", !1, CE("optgroup", {
      label: t("settings-for")
    }, CE("option", {
      value: -1
    }, t("all-games")))), !0);
    $select.addEventListener("input", e => {
      var id = parseInt($select.value);
      BxEventBus.Stream.emit("gameSettings.switched", {
        id
      });
    }), this.$streamSettingsSelection = CE("div", {
      class: "bx-stream-settings-selection bx-gone",
      _nearby: {
        orientation: "vertical"
      }
    }, CE("div", !1, $select), this.$tips), BxEventBus.Stream.on("xboxTitleId.changed", /*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31(_ref4) {
        var id, gameSettings, selectedId, $optGroup, _$optGroup$lastElemen, title, _t10;
        return _regenerator().w(function (_context31) {
          while (1) switch (_context31.n) {
            case 0:
              id = _ref4.id;
              _this22.playingGameId = id;
              gameSettings = STORAGE.Stream.getGameSettings(id), selectedId = gameSettings && !gameSettings.isEmpty() ? id : -1;
              setGameIdPref(selectedId);
              $optGroup = $select.querySelector("optgroup");
              while ($optGroup.childElementCount > 1) {
                (_$optGroup$lastElemen = $optGroup.lastElementChild) === null || _$optGroup$lastElemen === void 0 || _$optGroup$lastElemen.remove();
              }
              if (!(id >= 0)) {
                _context31.n = 4;
                break;
              }
              if (!(id === 0)) {
                _context31.n = 1;
                break;
              }
              _t10 = "Xbox";
              _context31.n = 3;
              break;
            case 1:
              _context31.n = 2;
              return XboxApi.getProductTitle(id);
            case 2:
              _t10 = _context31.v;
            case 3:
              title = _t10;
              $optGroup.appendChild(CE("option", {
                value: id
              }, title));
            case 4:
              $select.value = selectedId.toString(), BxEventBus.Stream.emit("gameSettings.switched", {
                id: selectedId
              });
            case 5:
              return _context31.a(2);
          }
        }, _callee31);
      }));
      return function (_x2) {
        return _ref5.apply(this, arguments);
      };
    }());
  }
  getStreamSettingsSelection() {
    return this.$streamSettingsSelection;
  }
  getTargetGameId() {
    return this.targetGameId;
  }
}
_SettingsManager = SettingsManager;
_defineProperty(SettingsManager, "instance", void 0);
_defineProperty(SettingsManager, "getInstance", () => {
  var _SettingsManager$inst;
  return (_SettingsManager$inst = _SettingsManager.instance) !== null && _SettingsManager$inst !== void 0 ? _SettingsManager$inst : _SettingsManager.instance = new _SettingsManager();
});
function onChangeVideoPlayerType() {
  var playerType = getStreamPref("video.player.type"),
    processing = getStreamPref("video.processing"),
    settingsManager = SettingsManager.getInstance();
  if (!settingsManager.hasElement("video.processing")) return;
  var isDisabled = !1,
    $videoProcessing = settingsManager.getElement("video.processing"),
    $videoProcessingMode = settingsManager.getElement("video.processing.mode"),
    $videoSharpness = settingsManager.getElement("video.processing.sharpness"),
    $videoPowerPreference = settingsManager.getElement("video.player.powerPreference"),
    $videoMaxFps = settingsManager.getElement("video.maxFps"),
    $optCas = $videoProcessing.querySelector(`option[value=${"cas"}]`);
  if (playerType === "default") {
    if ($videoProcessing.value = "usm", setStreamPref("video.processing", "usm", "direct"), $optCas && ($optCas.disabled = !0), UserAgent.isSafari()) isDisabled = !0;
  } else $optCas && ($optCas.disabled = !1);
  $videoProcessing.disabled = isDisabled, $videoSharpness.dataset.disabled = isDisabled.toString(), $videoProcessingMode.closest(".bx-settings-row").classList.toggle("bx-gone", !(playerType === "webgl2" && processing === "cas")), $videoPowerPreference.closest(".bx-settings-row").classList.toggle("bx-gone", playerType !== "webgl2"), $videoMaxFps.closest(".bx-settings-row").classList.toggle("bx-gone", playerType === "default");
}
function limitVideoPlayerFps(targetFps) {
  var _STATES$currentStream3;
  (_STATES$currentStream3 = STATES.currentStream.streamPlayerManager) === null || _STATES$currentStream3 === void 0 || (_STATES$currentStream3 = _STATES$currentStream3.getCanvasPlayer()) === null || _STATES$currentStream3 === void 0 || _STATES$currentStream3.setTargetFps(targetFps);
}
function updateVideoPlayer() {
  var streamPlayerManager = STATES.currentStream.streamPlayerManager;
  if (!streamPlayerManager) return;
  var options = {
    processing: getStreamPref("video.processing"),
    processingMode: getStreamPref("video.processing.mode"),
    sharpness: getStreamPref("video.processing.sharpness"),
    saturation: getStreamPref("video.saturation"),
    contrast: getStreamPref("video.contrast"),
    brightness: getStreamPref("video.brightness")
  };
  streamPlayerManager.switchPlayerType(getStreamPref("video.player.type")), limitVideoPlayerFps(getStreamPref("video.maxFps")), streamPlayerManager.updateOptions(options), streamPlayerManager.refreshPlayer();
}
function resizeVideoPlayer() {
  var _STATES$currentStream4;
  (_STATES$currentStream4 = STATES.currentStream.streamPlayerManager) === null || _STATES$currentStream4 === void 0 || _STATES$currentStream4.resizePlayer();
}
window.addEventListener("resize", resizeVideoPlayer);
class NavigationDialog {
  constructor() {
    _defineProperty(this, "dialogManager", void 0);
    _defineProperty(this, "onMountedCallbacks", []);
    this.dialogManager = NavigationDialogManager.getInstance();
  }
  isCancellable() {
    return !0;
  }
  isOverlayVisible() {
    return !0;
  }
  show() {
    var configs = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var clearStack = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    if (NavigationDialogManager.getInstance().show(this, configs, clearStack), !this.getFocusedElement()) this.focusIfNeeded();
  }
  hide() {
    NavigationDialogManager.getInstance().hide();
  }
  getFocusedElement() {
    var $activeElement = document.activeElement;
    if (!$activeElement) return null;
    if (this.$container.contains($activeElement)) return $activeElement;
    return null;
  }
  onBeforeMount() {
    var configs = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  }
  onMounted() {
    var configs = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var _iterator0 = _createForOfIteratorHelper(this.onMountedCallbacks),
      _step0;
    try {
      for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
        var callback = _step0.value;
        callback.call(this);
      }
    } catch (err) {
      _iterator0.e(err);
    } finally {
      _iterator0.f();
    }
  }
  onBeforeUnmount() {}
  onUnmounted() {}
  handleKeyPress(key) {
    return !1;
  }
  handleGamepad(button) {
    return !1;
  }
}
class NavigationDialogManager {
  constructor() {
    var _this23 = this;
    _defineProperty(this, "LOG_TAG", "NavigationDialogManager");
    _defineProperty(this, "gamepadPollingIntervalId", null);
    _defineProperty(this, "gamepadLastStates", []);
    _defineProperty(this, "gamepadHoldingIntervalId", null);
    _defineProperty(this, "$overlay", void 0);
    _defineProperty(this, "$container", void 0);
    _defineProperty(this, "dialog", null);
    _defineProperty(this, "dialogsStack", []);
    _defineProperty(this, "pollGamepad", () => {
      var gamepads = window.navigator.getGamepads();
      var _iterator1 = _createForOfIteratorHelper(gamepads),
        _step1;
      try {
        var _loop = function _loop() {
            var gamepad = _step1.value;
            if (!gamepad || !gamepad.connected) return 0; // continue
            if (gamepad.id === VIRTUAL_GAMEPAD_ID) return 0; // continue
            var axes = gamepad.axes,
              buttons = gamepad.buttons,
              releasedButton = null,
              heldButton = null,
              lastState = _this23.gamepadLastStates[gamepad.index],
              lastTimestamp,
              lastKey,
              lastKeyPressed;
            if (lastState) {
              var _lastState = _slicedToArray(lastState, 3);
              lastTimestamp = _lastState[0];
              lastKey = _lastState[1];
              lastKeyPressed = _lastState[2];
            }
            if (lastTimestamp && lastTimestamp === gamepad.timestamp) return 0; // continue
            var _iterator10 = _createForOfIteratorHelper(NavigationDialogManager.GAMEPAD_KEYS),
              _step10;
            try {
              for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
                var key = _step10.value;
                if (lastKey === key && !buttons[key].pressed) {
                  releasedButton = key;
                  break;
                } else if (buttons[key].pressed) {
                  heldButton = key;
                  break;
                }
              }
            } catch (err) {
              _iterator10.e(err);
            } finally {
              _iterator10.f();
            }
            if (heldButton === null && releasedButton === null && axes && axes.length >= 2) {
              if (lastKey) {
                var releasedHorizontal = Math.abs(axes[0]) < 0.1 && (lastKey === 102 || lastKey === 103),
                  releasedVertical = Math.abs(axes[1]) < 0.1 && (lastKey === 100 || lastKey === 101);
                if (releasedHorizontal || releasedVertical) releasedButton = lastKey;else heldButton = lastKey;
              } else if (axes[0] < -0.5) heldButton = 102;else if (axes[0] > 0.5) heldButton = 103;else if (axes[1] < -0.5) heldButton = 100;else if (axes[1] > 0.5) heldButton = 101;
            }
            if (heldButton !== null) {
              if (_this23.gamepadLastStates[gamepad.index] = [gamepad.timestamp, heldButton, !1], _this23.clearGamepadHoldingInterval(), NavigationDialogManager.GAMEPAD_DIRECTION_MAP[heldButton]) _this23.gamepadHoldingIntervalId = window.setInterval(() => {
                var lastState2 = _this23.gamepadLastStates[gamepad.index];
                if (lastState2) {
                  var _lastState2;
                  if (_lastState2 = _slicedToArray(lastState2, 3), lastTimestamp = _lastState2[0], lastKey = _lastState2[1], lastKeyPressed = _lastState2[2], lastKey === heldButton) {
                    _this23.handleGamepad(gamepad, heldButton);
                    return;
                  }
                }
                _this23.clearGamepadHoldingInterval();
              }, 100);
              return 0; // continue
            }
            if (releasedButton === null) {
              _this23.clearGamepadHoldingInterval();
              return 0; // continue
            }
            if (_this23.gamepadLastStates[gamepad.index] = null, lastKeyPressed) return {
              v: void 0
            };
            if (_this23.updateActiveInput("gamepad"), _this23.handleGamepad(gamepad, releasedButton)) return {
              v: void 0
            };
            if (releasedButton === 0) {
              var _document$activeEleme;
              (_document$activeEleme = document.activeElement) === null || _document$activeEleme === void 0 || _document$activeEleme.dispatchEvent(new MouseEvent("click", {
                bubbles: !0
              }));
              return {
                v: void 0
              };
            } else if (releasedButton === 1) {
              _this23.hide();
              return {
                v: void 0
              };
            }
          },
          _ret;
        for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
          _ret = _loop();
          if (_ret === 0) continue;
          if (_ret) return _ret.v;
        }
      } catch (err) {
        _iterator1.e(err);
      } finally {
        _iterator1.f();
      }
    });
    BxLogger.info(this.LOG_TAG, "constructor()"), this.$overlay = CE("div", {
      class: "bx-navigation-dialog-overlay bx-gone"
    }), this.$overlay.addEventListener("click", e => {
      var _this$dialog;
      e.preventDefault(), e.stopPropagation(), ((_this$dialog = this.dialog) === null || _this$dialog === void 0 ? void 0 : _this$dialog.isCancellable()) && this.hide();
    }), document.documentElement.appendChild(this.$overlay), this.$container = CE("div", {
      class: "bx-navigation-dialog bx-gone"
    }), document.documentElement.appendChild(this.$container), window.addEventListener(BxEvent.XCLOUD_GUIDE_MENU_SHOWN, e => this.hide()), new MutationObserver(mutationList => {
      if (mutationList.length === 0 || mutationList[0].addedNodes.length === 0) return;
      var $dialog = mutationList[0].addedNodes[0];
      if (!$dialog || !($dialog instanceof HTMLElement)) return;
      calculateSelectBoxes($dialog);
    }).observe(this.$container, {
      childList: !0
    });
  }
  updateActiveInput(input) {
    document.documentElement.dataset.activeInput = input;
  }
  handleEvent(event) {
    var _this$dialog2;
    switch (event.type) {
      case "keydown":
        this.updateActiveInput("keyboard");
        var $target = event.target,
          keyboardEvent = event,
          keyCode = keyboardEvent.code || keyboardEvent.key,
          handled = (_this$dialog2 = this.dialog) === null || _this$dialog2 === void 0 ? void 0 : _this$dialog2.handleKeyPress(keyCode);
        if (handled) {
          event.preventDefault(), event.stopPropagation();
          return;
        }
        if (keyCode === "ArrowUp" || keyCode === "ArrowDown") handled = !0, this.focusDirection(keyCode === "ArrowUp" ? 1 : 3);else if (keyCode === "ArrowLeft" || keyCode === "ArrowRight") {
          if (!($target instanceof HTMLInputElement && ($target.type === "text" || $target.type === "range"))) handled = !0, this.focusDirection(keyCode === "ArrowLeft" ? 4 : 2);
        } else if (keyCode === "Enter" || keyCode === "NumpadEnter" || keyCode === "Space") {
          if (!($target instanceof HTMLInputElement && $target.type === "text")) handled = !0, $target.dispatchEvent(new MouseEvent("click", {
            bubbles: !0
          }));
        } else if (keyCode === "Escape") handled = !0, this.hide();
        if (handled) event.preventDefault(), event.stopPropagation();
        break;
    }
  }
  isShowing() {
    return this.$container && !this.$container.classList.contains("bx-gone");
  }
  handleGamepad(gamepad, key) {
    var _this$dialog3;
    var handled = (_this$dialog3 = this.dialog) === null || _this$dialog3 === void 0 ? void 0 : _this$dialog3.handleGamepad(key);
    if (handled) return !0;
    var direction = NavigationDialogManager.GAMEPAD_DIRECTION_MAP[key];
    if (!direction) return !1;
    if (document.activeElement instanceof HTMLInputElement && document.activeElement.type === "range") {
      var $range = document.activeElement;
      if (direction === 4 || direction === 2) {
        var $numberStepper = $range.closest(".bx-number-stepper");
        if ($numberStepper) BxNumberStepper.change.call($numberStepper, direction === 4 ? "dec" : "inc");else $range.value = (parseInt($range.value) + parseInt($range.step) * (direction === 4 ? -1 : 1)).toString(), $range.dispatchEvent(new InputEvent("input"));
        handled = !0;
      }
    }
    if (!handled) this.focusDirection(direction);
    return this.gamepadLastStates[gamepad.index] && (this.gamepadLastStates[gamepad.index][2] = !0), !0;
  }
  clearGamepadHoldingInterval() {
    this.gamepadHoldingIntervalId && window.clearInterval(this.gamepadHoldingIntervalId), this.gamepadHoldingIntervalId = null;
  }
  show(dialog) {
    var configs = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var clearStack = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
    this.clearGamepadHoldingInterval(), BxEventBus.Script.emit("dialog.shown", {}), window.BX_EXPOSED.disableGamepadPolling = !0, document.body.classList.add("bx-no-scroll"), this.unmountCurrentDialog(), this.dialogsStack.push(dialog), this.dialog = dialog, dialog.onBeforeMount(configs), this.$container.appendChild(dialog.getContent()), dialog.onMounted(configs), this.$overlay.classList.remove("bx-gone"), this.$overlay.classList.toggle("bx-invisible", !dialog.isOverlayVisible()), this.$container.classList.remove("bx-gone"), this.$container.addEventListener("keydown", this), this.startGamepadPolling();
  }
  hide() {
    if (this.clearGamepadHoldingInterval(), !this.isShowing()) return;
    if (document.body.classList.remove("bx-no-scroll"), BxEventBus.Script.emit("dialog.dismissed", {}), this.$overlay.classList.add("bx-gone"), this.$overlay.classList.remove("bx-invisible"), this.$container.classList.add("bx-gone"), this.$container.removeEventListener("keydown", this), this.stopGamepadPolling(), this.dialog) {
      var dialogIndex = this.dialogsStack.indexOf(this.dialog);
      if (dialogIndex > -1) this.dialogsStack = this.dialogsStack.slice(0, dialogIndex);
    }
    if (this.unmountCurrentDialog(), window.BX_EXPOSED.disableGamepadPolling = !1, this.dialogsStack.length) this.dialogsStack[this.dialogsStack.length - 1].show();
  }
  focus($elm) {
    if (!$elm) return !1;
    if ($elm.nearby && $elm.nearby.focus) if ($elm.nearby.focus instanceof HTMLElement) return this.focus($elm.nearby.focus);else return $elm.nearby.focus();
    return $elm.focus(), $elm === document.activeElement;
  }
  getOrientation($elm) {
    var nearby = $elm.nearby || {};
    if (nearby.selfOrientation) return nearby.selfOrientation;
    var orientation,
      $current = $elm.parentElement;
    while ($current !== this.$container) {
      var _$current$nearby;
      var tmp = (_$current$nearby = $current.nearby) === null || _$current$nearby === void 0 ? void 0 : _$current$nearby.orientation;
      if ($current.nearby && tmp) {
        orientation = tmp;
        break;
      }
      $current = $current.parentElement;
    }
    return orientation = orientation || "vertical", setNearby($elm, {
      selfOrientation: orientation
    }), orientation;
  }
  findNextTarget($focusing, direction) {
    var checkParent = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
    var checked = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
    if (!$focusing || $focusing === this.$container) return null;
    if (checked.includes($focusing)) return null;
    checked.push($focusing);
    var $target = $focusing,
      $parent = $target.parentElement,
      nearby = $target.nearby || {},
      orientation = this.getOrientation($target);
    if (nearby[1] && direction === 1) return nearby[1];else if (nearby[3] && direction === 3) return nearby[3];else if (nearby[4] && direction === 4) return nearby[4];else if (nearby[2] && direction === 2) return nearby[2];
    var siblingProperty = NavigationDialogManager.SIBLING_PROPERTY_MAP[orientation][direction];
    if (siblingProperty) {
      var $sibling = $target;
      while ($sibling[siblingProperty]) {
        $sibling = $sibling[siblingProperty];
        var $focusable = this.findFocusableElement($sibling, direction);
        if ($focusable) return $focusable;
      }
    }
    if (nearby.loop) {
      if (nearby.loop(direction)) return null;
    }
    if (checkParent) return this.findNextTarget($parent, direction, checkParent, checked);
    return null;
  }
  findFocusableElement($elm, direction) {
    var _$elm$nearby, _$elm$nearby2;
    if (!$elm) return null;
    if (!!$elm.disabled) return null;
    if (!isElementVisible($elm)) return null;
    if ($elm.tabIndex > -1) return $elm;
    var focus = (_$elm$nearby = $elm.nearby) === null || _$elm$nearby === void 0 ? void 0 : _$elm$nearby.focus;
    if (focus) {
      if (focus instanceof HTMLElement) return this.findFocusableElement(focus, direction);else if (typeof focus === "function") {
        if (focus()) return document.activeElement;
      }
    }
    var children = Array.from($elm.children),
      orientation = ((_$elm$nearby2 = $elm.nearby) === null || _$elm$nearby2 === void 0 ? void 0 : _$elm$nearby2.orientation) || "vertical";
    if (orientation === "horizontal" || orientation === "vertical" && direction === 1) children.reverse();
    for (var _i4 = 0, _children = children; _i4 < _children.length; _i4++) {
      var $child = _children[_i4];
      if (!$child || !($child instanceof HTMLElement)) return null;
      var $target = this.findFocusableElement($child, direction);
      if ($target) return $target;
    }
    return null;
  }
  startGamepadPolling() {
    this.stopGamepadPolling(), this.gamepadPollingIntervalId = window.setInterval(this.pollGamepad, NavigationDialogManager.GAMEPAD_POLLING_INTERVAL);
  }
  stopGamepadPolling() {
    this.gamepadLastStates = [], this.gamepadPollingIntervalId && window.clearInterval(this.gamepadPollingIntervalId), this.gamepadPollingIntervalId = null;
  }
  focusDirection(direction) {
    var dialog = this.dialog;
    if (!dialog) return;
    var $focusing = dialog.getFocusedElement();
    if (!$focusing || !this.findFocusableElement($focusing, direction)) return dialog.focusIfNeeded(), null;
    var $target = this.findNextTarget($focusing, direction, !0);
    this.focus($target);
  }
  unmountCurrentDialog() {
    var _this$$container$firs;
    var dialog = this.dialog;
    dialog && dialog.onBeforeUnmount(), (_this$$container$firs = this.$container.firstChild) !== null && _this$$container$firs !== void 0 && _this$$container$firs.remove(), dialog && dialog.onUnmounted(), this.dialog = null;
  }
}
_NavigationDialogManager = NavigationDialogManager;
_defineProperty(NavigationDialogManager, "instance", void 0);
_defineProperty(NavigationDialogManager, "getInstance", () => {
  var _NavigationDialogMana;
  return (_NavigationDialogMana = _NavigationDialogManager.instance) !== null && _NavigationDialogMana !== void 0 ? _NavigationDialogMana : _NavigationDialogManager.instance = new _NavigationDialogManager();
});
_defineProperty(NavigationDialogManager, "GAMEPAD_POLLING_INTERVAL", 50);
_defineProperty(NavigationDialogManager, "GAMEPAD_KEYS", [0, 1, 2, 3, 12, 15, 13, 14, 4, 5, 6, 7, 10, 11, 8, 9]);
_defineProperty(NavigationDialogManager, "GAMEPAD_DIRECTION_MAP", {
  12: 1,
  13: 3,
  14: 4,
  15: 2,
  100: 1,
  101: 3,
  102: 4,
  103: 2
});
_defineProperty(NavigationDialogManager, "SIBLING_PROPERTY_MAP", {
  horizontal: {
    4: "previousElementSibling",
    2: "nextElementSibling"
  },
  vertical: {
    1: "previousElementSibling",
    3: "nextElementSibling"
  }
});
var LOG_TAG = "TouchController";
class TouchController {
  static setXboxTitleId(xboxTitleId) {
    _xboxTitleId._ = xboxTitleId;
  }
  static getCustomLayouts() {
    var xboxTitleId = _xboxTitleId._;
    if (!xboxTitleId) return null;
    return _customLayouts._[xboxTitleId];
  }
  static enable() {
    _enabled._ = !0;
  }
  static disable() {
    _enabled._ = !1;
  }
  static isEnabled() {
    return _enabled._;
  }
  static toggleVisibility() {
    var _document$querySelect2;
    if (!_dataChannel._) return !1;
    var $container = (_document$querySelect2 = document.querySelector("#BabylonCanvasContainer-main")) === null || _document$querySelect2 === void 0 ? void 0 : _document$querySelect2.parentElement;
    if (!$container) return !1;
    return $container.classList.toggle("bx-offscreen"), !$container.classList.contains("bx-offscreen");
  }
  static reset() {
    _enabled._ = !1, _dataChannel._ = null, _xboxTitleId._ = null, _$style._ && (_$style._.textContent = "");
  }
  static requestCustomLayouts() {
    var _arguments0 = arguments;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33() {
      var retries, xboxTitleId, json, layouts, _t12;
      return _regenerator().w(function (_context33) {
        while (1) switch (_context33.p = _context33.n) {
          case 0:
            retries = _arguments0.length > 0 && _arguments0[0] !== undefined ? _arguments0[0] : 1;
            xboxTitleId = _xboxTitleId._;
            if (xboxTitleId) {
              _context33.n = 1;
              break;
            }
            return _context33.a(2);
          case 1:
            if (!(xboxTitleId in _customLayouts._)) {
              _context33.n = 2;
              break;
            }
            _dispatchLayouts.call(TouchController, _customLayouts._[xboxTitleId]);
            return _context33.a(2);
          case 2:
            if (!(retries = retries || 1, retries > 2)) {
              _context33.n = 3;
              break;
            }
            _customLayouts._[xboxTitleId] = null, window.setTimeout(() => _dispatchLayouts.call(TouchController, null), 1000);
            return _context33.a(2);
          case 3:
            _context33.p = 3;
            _context33.n = 4;
            return NATIVE_FETCH(GhPagesUtils.getUrl(`touch-layouts/${xboxTitleId}.json`));
          case 4:
            _context33.n = 5;
            return _context33.v.json();
          case 5:
            json = _context33.v;
            layouts = {};
            json.layouts.forEach(/*#__PURE__*/function () {
              var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32(layoutName) {
                var baseLayouts, layoutUrl, _t11;
                return _regenerator().w(function (_context32) {
                  while (1) switch (_context32.p = _context32.n) {
                    case 0:
                      baseLayouts = {};
                      if (!(layoutName in _baseCustomLayouts._)) {
                        _context32.n = 1;
                        break;
                      }
                      baseLayouts = _baseCustomLayouts._[layoutName];
                      _context32.n = 5;
                      break;
                    case 1:
                      _context32.p = 1;
                      layoutUrl = GhPagesUtils.getUrl(`touch-layouts/layouts/${layoutName}.json`);
                      _context32.n = 2;
                      return NATIVE_FETCH(layoutUrl);
                    case 2:
                      _context32.n = 3;
                      return _context32.v.json();
                    case 3:
                      baseLayouts = _context32.v.layouts;
                      _baseCustomLayouts._[layoutName] = baseLayouts;
                      _context32.n = 5;
                      break;
                    case 4:
                      _context32.p = 4;
                      _t11 = _context32.v;
                    case 5:
                      Object.assign(layouts, baseLayouts);
                    case 6:
                      return _context32.a(2);
                  }
                }, _callee32, null, [[1, 4]]);
              }));
              return function (_x3) {
                return _ref6.apply(this, arguments);
              };
            }()), json.layouts = layouts, _customLayouts._[xboxTitleId] = json, window.setTimeout(() => _dispatchLayouts.call(TouchController, json), 1000);
            _context33.n = 7;
            break;
          case 6:
            _context33.p = 6;
            _t12 = _context33.v;
            TouchController.requestCustomLayouts(retries + 1);
          case 7:
            return _context33.a(2);
        }
      }, _callee33, null, [[3, 6]]);
    }))();
  }
  static applyCustomLayout(layoutId) {
    var _customLayouts$_$xbox;
    var delay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    if (!window.BX_EXPOSED.touchLayoutManager) {
      var listener = e => {
        if (_enabled._) TouchController.applyCustomLayout(layoutId, 0);
      };
      window.addEventListener(BxEvent.TOUCH_LAYOUT_MANAGER_READY, listener, {
        once: !0
      });
      return;
    }
    var xboxTitleId = _xboxTitleId._;
    if (!xboxTitleId) {
      BxLogger.error(LOG_TAG, "Invalid xboxTitleId");
      return;
    }
    if (!layoutId) layoutId = ((_customLayouts$_$xbox = _customLayouts._[xboxTitleId]) === null || _customLayouts$_$xbox === void 0 ? void 0 : _customLayouts$_$xbox.default_layout) || null;
    if (!layoutId) {
      BxLogger.warning(LOG_TAG, "Invalid layoutId, show default controller"), _enabled._ && _showDefault.call(TouchController);
      return;
    }
    var layoutChanged = _currentLayoutId._ !== layoutId;
    _currentLayoutId._ = layoutId;
    var layoutData = _customLayouts._[xboxTitleId];
    if (!xboxTitleId || !layoutId || !layoutData) {
      _enabled._ && _showDefault.call(TouchController);
      return;
    }
    var layout = layoutData.layouts[layoutId] || layoutData.layouts[layoutData.default_layout];
    if (!layout) return;
    var msg,
      html = !1;
    if (layout.author) {
      var author = `<b>${escapeHtml(layout.author)}</b>`;
      msg = t("touch-control-layout-by", {
        name: author
      }), html = !0;
    } else msg = t("touch-control-layout");
    layoutChanged && Toast.show(msg, layout.name, {
      html
    }), window.setTimeout(() => {
      window.BX_EXPOSED.shouldShowSensorControls = JSON.stringify(layout).includes("gyroscope"), window.BX_EXPOSED.touchLayoutManager.changeLayoutForScope({
        type: "showLayout",
        scope: xboxTitleId,
        subscope: "base",
        layout: {
          id: "System.Standard",
          displayName: "System",
          layoutFile: layout
        }
      });
    }, delay);
  }
  static updateCustomList() {
    _customList._ = GhPagesUtils.getTouchControlCustomList();
  }
  static getCustomList() {
    return _customList._;
  }
  static hasCustomControl(productId) {
    var _customList$_;
    return (_customList$_ = _customList._) === null || _customList$_ === void 0 ? void 0 : _customList$_.includes(productId);
  }
  static setup() {
    window.testTouchLayout = layout => {
      var touchLayoutManager = window.BX_EXPOSED.touchLayoutManager;
      touchLayoutManager && touchLayoutManager.changeLayoutForScope({
        type: "showLayout",
        scope: "" + _xboxTitleId._,
        subscope: "base",
        layout: {
          id: "System.Standard",
          displayName: "Custom",
          layoutFile: layout
        }
      });
    };
    var $style = document.createElement("style");
    document.documentElement.appendChild($style), _$style._ = $style;
    var PREF_STYLE_STANDARD = getGlobalPref("touchController.style.standard"),
      PREF_STYLE_CUSTOM = getGlobalPref("touchController.style.custom");
    BxEventBus.Stream.on("dataChannelCreated", payload => {
      var dataChannel = payload.dataChannel;
      if ((dataChannel === null || dataChannel === void 0 ? void 0 : dataChannel.label) !== "message") return;
      var filter = "";
      if (_enabled._) {
        if (PREF_STYLE_STANDARD === "white") filter = "grayscale(1) brightness(2)";else if (PREF_STYLE_STANDARD === "muted") filter = "sepia(0.5)";
      } else if (PREF_STYLE_CUSTOM === "muted") filter = "sepia(0.5)";
      if (filter) $style.textContent = `#babylon-canvas { filter: ${filter} !important; }`;else $style.textContent = "";
      _dataChannel._ = dataChannel, dataChannel.addEventListener("open", () => {
        window.setTimeout(_show, 1000);
      });
      var focused = !1;
      dataChannel.addEventListener("message", msg => {
        if (msg.origin === "better-xcloud" || typeof msg.data !== "string") return;
        if (msg.data.includes("touchcontrols/showtitledefault")) {
          if (_enabled._) if (focused) TouchController.requestCustomLayouts();else _showDefault.call(TouchController);
          return;
        }
        try {
          if (msg.data.includes("/titleinfo")) {
            var json = JSON.parse(JSON.parse(msg.data).content);
            if (focused = json.focused, !json.focused) _show.call(TouchController);
            TouchController.setXboxTitleId(parseInt(json.titleid, 16).toString());
          }
        } catch (e) {
          BxLogger.error(LOG_TAG, "Load custom layout", e);
        }
      });
    });
  }
}
_TouchController = TouchController;
function _showDefault() {
  _dispatchMessage.call(_TouchController, _EVENT_SHOW_DEFAULT_CONTROLLER._);
}
function _show() {
  var _document$querySelect0;
  (_document$querySelect0 = document.querySelector("#BabylonCanvasContainer-main")) === null || _document$querySelect0 === void 0 || (_document$querySelect0 = _document$querySelect0.parentElement) === null || _document$querySelect0 === void 0 || _document$querySelect0.classList.remove("bx-offscreen");
}
function _dispatchMessage(msg) {
  _dataChannel._ && window.setTimeout(() => {
    _dataChannel._.dispatchEvent(msg);
  }, 10);
}
function _dispatchLayouts(data) {
  _TouchController.applyCustomLayout(null, 1000), BxEvent.dispatch(window, BxEvent.CUSTOM_TOUCH_LAYOUTS_LOADED);
}
var _EVENT_SHOW_DEFAULT_CONTROLLER = {
  _: new MessageEvent("message", {
    data: JSON.stringify({
      content: '{"layoutId":""}',
      target: "/streaming/touchcontrols/showlayoutv2",
      type: "Message"
    }),
    origin: "better-xcloud"
  })
};
var _$style = {
  _: void 0
};
var _enabled = {
  _: !1
};
var _dataChannel = {
  _: void 0
};
var _customLayouts = {
  _: {}
};
var _baseCustomLayouts = {
  _: {}
};
var _currentLayoutId = {
  _: void 0
};
var _customList = {
  _: void 0
};
var _xboxTitleId = {
  _: null
};
var controller_customization_default = "var shareButtonPressed=currentGamepad.buttons[17]?.pressed,shareButtonHandled=!1,xCloudGamepad=$xCloudGamepadVar$;if(currentGamepad.id in window.BX_STREAM_SETTINGS.controllers){let controller=window.BX_STREAM_SETTINGS.controllers[currentGamepad.id];if(controller?.customization){let{mapping,ranges}=controller.customization,pressedButtons={},releasedButtons={},isModified=!1;if(ranges.LeftTrigger){let[from,to]=ranges.LeftTrigger;xCloudGamepad.LeftTrigger=xCloudGamepad.LeftTrigger>to?1:xCloudGamepad.LeftTrigger,xCloudGamepad.LeftTrigger=xCloudGamepad.LeftTrigger<from?0:xCloudGamepad.LeftTrigger}if(ranges.RightTrigger){let[from,to]=ranges.RightTrigger;xCloudGamepad.RightTrigger=xCloudGamepad.RightTrigger>to?1:xCloudGamepad.RightTrigger,xCloudGamepad.RightTrigger=xCloudGamepad.RightTrigger<from?0:xCloudGamepad.RightTrigger}if(ranges.LeftThumb){let[from,to]=ranges.LeftThumb,xAxis=xCloudGamepad.LeftThumbXAxis,yAxis=xCloudGamepad.LeftThumbYAxis,range=Math.abs(Math.sqrt(xAxis*xAxis+yAxis*yAxis)),newRange=range>to?1:range;if(newRange=newRange<from?0:newRange,newRange!==range)xCloudGamepad.LeftThumbXAxis=xAxis*(newRange/range),xCloudGamepad.LeftThumbYAxis=yAxis*(newRange/range)}if(ranges.RightThumb){let[from,to]=ranges.RightThumb,xAxis=xCloudGamepad.RightThumbXAxis,yAxis=xCloudGamepad.RightThumbYAxis,range=Math.abs(Math.sqrt(xAxis*xAxis+yAxis*yAxis)),newRange=range>to?1:range;if(newRange=newRange<from?0:newRange,newRange!==range)xCloudGamepad.RightThumbXAxis=xAxis*(newRange/range),xCloudGamepad.RightThumbYAxis=yAxis*(newRange/range)}if(shareButtonPressed&&\"Share\"in mapping){let targetButton=mapping.Share;if(typeof targetButton===\"string\")pressedButtons[targetButton]=1;shareButtonHandled=!0,delete mapping.Share}let key;for(key in mapping){let mappedKey=mapping[key];if(key===\"LeftStickAxes\"||key===\"RightStickAxes\"){let sourceX,sourceY,targetX,targetY;if(key===\"LeftStickAxes\")sourceX=\"LeftThumbXAxis\",sourceY=\"LeftThumbYAxis\",targetX=\"RightThumbXAxis\",targetY=\"RightThumbYAxis\";else sourceX=\"RightThumbXAxis\",sourceY=\"RightThumbYAxis\",targetX=\"LeftThumbXAxis\",targetY=\"LeftThumbYAxis\";if(typeof mappedKey===\"string\"){let rangeX=xCloudGamepad[sourceX],rangeY=xCloudGamepad[sourceY];if(Math.abs(Math.sqrt(rangeX*rangeX+rangeY*rangeY))>=0.1)pressedButtons[targetX]=rangeX,pressedButtons[targetY]=rangeY}releasedButtons[sourceX]=0,releasedButtons[sourceY]=0,isModified=!0}else if(typeof mappedKey===\"string\"){let pressed=!1,value=0;if(key===\"LeftTrigger\"||key===\"RightTrigger\"){let currentRange=xCloudGamepad[key];if(mappedKey===\"LeftTrigger\"||mappedKey===\"RightTrigger\")pressed=currentRange>=0.1,value=currentRange;else pressed=!0,value=currentRange>=0.9?1:0}else if(xCloudGamepad[key])pressed=!0,value=xCloudGamepad[key];if(pressed)pressedButtons[mappedKey]=value,releasedButtons[key]=0,isModified=!0}else if(mappedKey===!1)pressedButtons[key]=0,isModified=!0}isModified&&Object.assign(xCloudGamepad,releasedButtons,pressedButtons)}}if(shareButtonPressed&&!shareButtonHandled)window.dispatchEvent(new Event(BxEvent.CAPTURE_SCREENSHOT));\n";
var poll_gamepad_default = "var self=this;if(window.BX_EXPOSED.disableGamepadPolling){self.inputConfiguration.useIntervalWorkerThreadForInput&&self.intervalWorker?self.intervalWorker.scheduleTimer(50):self.pollGamepadssetTimeoutTimerID=window.setTimeout(self.pollGamepads,50);return}var currentGamepad=$gamepadVar$,btnHome=currentGamepad.buttons[16];if(btnHome){if(!self.bxHomeStates)self.bxHomeStates={};let intervalMs=0,hijack=!1;if(btnHome.pressed)if(hijack=!0,intervalMs=16,self.gamepadIsIdle.set(currentGamepad.index,!1),self.bxHomeStates[currentGamepad.index]){let lastTimestamp=self.bxHomeStates[currentGamepad.index].timestamp;if(currentGamepad.timestamp!==lastTimestamp){if(self.bxHomeStates[currentGamepad.index].timestamp=currentGamepad.timestamp,window.BX_EXPOSED.handleControllerShortcut(currentGamepad))self.bxHomeStates[currentGamepad.index].shortcutPressed+=1}}else window.BX_EXPOSED.resetControllerShortcut(currentGamepad.index),self.bxHomeStates[currentGamepad.index]={shortcutPressed:0,timestamp:currentGamepad.timestamp};else if(self.bxHomeStates[currentGamepad.index]){hijack=!0;let info=structuredClone(self.bxHomeStates[currentGamepad.index]);if(self.bxHomeStates[currentGamepad.index]=null,info.shortcutPressed===0){let fakeGamepadMappings=[{GamepadIndex:currentGamepad.index,A:0,B:0,X:0,Y:0,LeftShoulder:0,RightShoulder:0,LeftTrigger:0,RightTrigger:0,View:0,Menu:0,LeftThumb:0,RightThumb:0,DPadUp:0,DPadDown:0,DPadLeft:0,DPadRight:0,Nexus:1,LeftThumbXAxis:0,LeftThumbYAxis:0,RightThumbXAxis:0,RightThumbYAxis:0,PhysicalPhysicality:0,VirtualPhysicality:0,Dirty:!0,Virtual:!1}];intervalMs=currentGamepad.timestamp-info.timestamp>=500?500:100,self.inputSink.onGamepadInput(performance.now()-intervalMs,fakeGamepadMappings)}else intervalMs=window.BX_STREAM_SETTINGS.controllerPollingRate}if(hijack&&intervalMs){self.inputConfiguration.useIntervalWorkerThreadForInput&&self.intervalWorker?self.intervalWorker.scheduleTimer(intervalMs):self.pollGamepadssetTimeoutTimerID=setTimeout(self.pollGamepads,intervalMs);return}}\n";
var expose_stream_session_default = 'var self=this;window.BX_EXPOSED.streamSession=self;var orgSetMicrophoneState=self.setMicrophoneState.bind(self);self.setMicrophoneState=(state)=>{orgSetMicrophoneState(state),window.BxEventBus.Stream.emit("microphone.state.changed",{state})};window.dispatchEvent(new Event(BxEvent.STREAM_SESSION_READY));var updateDimensionsStr=self.updateDimensions.toString();if(updateDimensionsStr.startsWith("function "))updateDimensionsStr=updateDimensionsStr.substring(9);var renderTargetVar=updateDimensionsStr.match(/if\\((\\w+)\\){/)[1];updateDimensionsStr=updateDimensionsStr.replaceAll(renderTargetVar+".scroll","scroll");updateDimensionsStr=updateDimensionsStr.replace(`if(${renderTargetVar}){`,`\nif (${renderTargetVar}) {\nconst scrollWidth = ${renderTargetVar}.dataset.width ? parseInt(${renderTargetVar}.dataset.width) : ${renderTargetVar}.scrollWidth;\nconst scrollHeight = ${renderTargetVar}.dataset.height ? parseInt(${renderTargetVar}.dataset.height) : ${renderTargetVar}.scrollHeight;\n`);eval(`this.updateDimensions = function ${updateDimensionsStr}`);\n';
var game_card_icons_default = `var supportedInputIcons=$supportedInputIcons$,productId=$productId$;supportedInputIcons.shift();if(window.BX_EXPOSED.localCoOpManager.isSupported(productId))supportedInputIcons.push(window.BX_EXPOSED.createReactLocalCoOpIcon);`;
var local_co_op_enable_default = 'this.orgOnGamepadChanged=this.onGamepadChanged;this.orgOnGamepadInput=this.onGamepadInput;var match,onGamepadChangedStr=this.onGamepadChanged.toString();if(onGamepadChangedStr.startsWith("function "))onGamepadChangedStr=onGamepadChangedStr.substring(9);onGamepadChangedStr=onGamepadChangedStr.replaceAll("0","arguments[1]");eval(`this.patchedOnGamepadChanged = function ${onGamepadChangedStr}`);var onGamepadInputStr=this.onGamepadInput.toString();if(onGamepadInputStr.startsWith("function "))onGamepadInputStr=onGamepadInputStr.substring(9);match=onGamepadInputStr.match(/(\\w+\\.GamepadIndex)/);if(match){let gamepadIndexVar=match[0];onGamepadInputStr=onGamepadInputStr.replace("this.gamepadStates.get(",`this.gamepadStates.get(${gamepadIndexVar},`),eval(`this.patchedOnGamepadInput = function ${onGamepadInputStr}`),BxLogger.info("supportLocalCoOp","âœ… Successfully patched local co-op support")}else BxLogger.error("supportLocalCoOp","âŒ Unable to patch local co-op support");this.toggleLocalCoOp=(enable)=>{BxLogger.info("toggleLocalCoOp",enable?"Enabled":"Disabled"),this.onGamepadChanged=enable?this.patchedOnGamepadChanged:this.orgOnGamepadChanged,this.onGamepadInput=enable?this.patchedOnGamepadInput:this.orgOnGamepadInput;let gamepads=window.navigator.getGamepads();for(let gamepad of gamepads){if(!gamepad?.connected)continue;if(gamepad.id.includes("Better xCloud"))continue;gamepad._noToast=!0,window.dispatchEvent(new GamepadEvent("gamepaddisconnected",{gamepad})),window.dispatchEvent(new GamepadEvent("gamepadconnected",{gamepad}))}};window.BX_EXPOSED.toggleLocalCoOp=this.toggleLocalCoOp.bind(null);\n';
var remote_play_keep_alive_default = `try{if(JSON.parse(e).reason==="WarningForBeingIdle"&&window.location.pathname.includes("/play/consoles/launch/")){this.sendKeepAlive();return}}catch(ex){console.log(ex)}`;
var vibration_adjust_default = `if(e?.gamepad?.connected){let gamepadSettings=window.BX_STREAM_SETTINGS.controllers[e.gamepad.id];if(gamepadSettings?.customization){let intensity=gamepadSettings.customization.vibrationIntensity;if(intensity<=0){e.repeat=0;return}else if(intensity<1)e.leftMotorPercent*=intensity,e.rightMotorPercent*=intensity,e.leftTriggerMotorPercent*=intensity,e.rightTriggerMotorPercent*=intensity}}`;
var stream_hud_default = `window.BX_EXPOSED.showStreamMenu=$onShowStreamMenu$;$guideUI$=null;window.BX_EXPOSED.reactUseEffect(()=>{window.BxEventBus.Stream.emit("ui.streamHud.rendered",{expanded:$offset$.x===0})});`;
var create_portal_default = `var $dom=arguments[1];if($dom&&$dom instanceof HTMLElement&&$dom.id==="gamepass-dialog-root"){let showing=!1,$dialog=$dom.firstElementChild?.firstElementChild;if($dialog)showing=!$dialog.className.includes("pageChangeExit");window.BxEventBus.Script.emit(showing?"dialog.shown":"dialog.dismissed",{})}`;
class PatcherUtils {
  static indexOf(txt, searchString, startIndex) {
    var maxRange = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
    var after = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : !1;
    if (startIndex < 0) return -1;
    var index = txt.indexOf(searchString, startIndex);
    if (index < 0 || maxRange && index - startIndex > maxRange) return -1;
    return after ? index + searchString.length : index;
  }
  static lastIndexOf(txt, searchString, startIndex) {
    var maxRange = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
    var after = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : !1;
    if (startIndex < 0) return -1;
    var index = txt.lastIndexOf(searchString, startIndex);
    if (index < 0 || maxRange && startIndex - index > maxRange) return -1;
    return after ? index + searchString.length : index;
  }
  static insertAt(txt, index, insertString) {
    return txt.substring(0, index) + insertString + txt.substring(index);
  }
  static replaceWith(txt, index, fromString, toString) {
    return txt.substring(0, index) + toString + txt.substring(index + fromString.length);
  }
  static replaceAfterIndex(txt, search, replaceWith, index) {
    var before = txt.slice(0, index),
      after = txt.slice(index).replace(search, replaceWith);
    return before + after;
  }
  static filterPatches(patches) {
    return patches.filter(item2 => !!item2);
  }
  static patchBeforePageLoad(str, page) {
    var index = str.indexOf(`chunkName:()=>"${page}-page",`);
    if (index < 0) return !1;
    return str = PatcherUtils.replaceAfterIndex(str, "requireAsync(e){", `requireAsync(e){window.BX_EXPOSED.beforePageLoad("${page}");`, index), str = PatcherUtils.replaceAfterIndex(str, "requireSync(e){", `requireSync(e){window.BX_EXPOSED.beforePageLoad("${page}");`, index), str;
  }
  static isVarCharacter(char) {
    var code = char.charCodeAt(0),
      isUppercase = code >= 65 && code <= 90,
      isLowercase = code >= 97 && code <= 122,
      isDigit = code >= 48 && code <= 57;
    return isUppercase || isLowercase || isDigit || char === "_" || char === "$";
  }
  static getVariableNameBefore(str, index) {
    if (index < 0) return null;
    var end = index,
      start = end - 1;
    while (PatcherUtils.isVarCharacter(str[start])) start -= 1;
    return str.substring(start + 1, end);
  }
  static getVariableNameAfter(str, index) {
    if (index < 0) return null;
    var start = index,
      end = start + 1;
    while (PatcherUtils.isVarCharacter(str[end])) end += 1;
    return str.substring(start, end);
  }
  static injectUseEffect(str, index, group, eventName) {
    var separator = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : ";";
    var newCode = `window.BX_EXPOSED.reactUseEffect(() => window.BxEventBus.${group}.emit('${eventName}', {}), [])${separator}`;
    return str = PatcherUtils.insertAt(str, index, newCode), str;
  }
  static findAndParseParams(str, index, maxRange) {
    var substr = str.substring(index, index + maxRange),
      startIndex = substr.indexOf("({");
    if (startIndex < 0) return !1;
    startIndex += 1;
    var endIndex = substr.indexOf("})", startIndex);
    if (endIndex < 0) return !1;
    endIndex += 1;
    try {
      var input = substr.substring(startIndex, endIndex);
      return PatcherUtils.parseObjectVariables(input);
    } catch (_unused) {
      return null;
    }
  }
  static parseObjectVariables(input) {
    try {
      var pairs = [...input.matchAll(/(\w+)\s*:\s*([a-zA-Z_$][\w$]*)/g)],
        result = {};
      for (var _i5 = 0, _pairs = pairs; _i5 < _pairs.length; _i5++) {
        var _pairs$_i = _slicedToArray(_pairs[_i5], 3),
          _ = _pairs$_i[0],
          key = _pairs$_i[1],
          value = _pairs$_i[2];
        result[key] = value;
      }
      return result;
    } catch (_unused2) {
      return null;
    }
  }
}
var LOG_TAG2 = "Patcher",
  PATCHES = {
    disableAiTrack(str) {
      var text = ".track=function(",
        index = str.indexOf('"AppInsightsCore.initialize"');
      if (index > -1 && (index = PatcherUtils.indexOf(str, '"AppInsightsCore.track"', index)), index > -1 && (index = PatcherUtils.lastIndexOf(str, text, index, 300)), index < 0) return !1;
      return PatcherUtils.replaceWith(str, index, text, ".track=function(e){},!!function(");
    },
    disableTelemetryProvider(str) {
      var text = "this.enableLightweightTelemetry=!";
      if (!str.includes(text)) return !1;
      var newCode = ["this.trackEvent", "this.trackPageView", "this.trackHttpCompleted", "this.trackHttpFailed", "this.trackError", "this.trackErrorLike", "this.onTrackEvent", "()=>{}"].join("=");
      return str.replace(text, newCode + ";" + text);
    },
    disableIndexDbLogging(str) {
      var text = ",this.logsDb=new";
      if (!str.includes(text)) return !1;
      var newCode = ",this.log=()=>{}";
      return str.replace(text, newCode + text);
    },
    websiteLayout(str) {
      var text = '?"tv":"default"';
      if (!str.includes(text)) return !1;
      var layout = getGlobalPref("ui.layout") === "tv" ? "tv" : "default";
      return str.replace(text, `?"${layout}":"${layout}"`);
    },
    remotePlayPostStreamRedirectUrl(str) {
      var text = ".RemotePlayRoot.getLink()):";
      if (!str.includes(text)) return !1;
      return str = str.replace(text, ".Home.getLink()):"), str;
    },
    remotePlayKeepAlive(str) {
      var text = "onServerDisconnectMessage(e){";
      if (!str.includes(text)) return !1;
      return str = str.replace(text, text + remote_play_keep_alive_default), str;
    },
    remotePlayDisableAchievementToast(str) {
      var text = ".AchievementUnlock:{";
      if (!str.includes(text)) return !1;
      var newCode = "if (window.location.pathname.includes('/play/consoles/launch/')) return;";
      return str.replace(text, text + newCode);
    },
    blockWebRtcStatsCollector(str) {
      var text = "this.shouldCollectStats=!0";
      if (!str.includes(text)) return !1;
      return str.replace(text, "this.shouldCollectStats=!1");
    },
    patchPollGamepads(str) {
      var index = str.indexOf('()(this,"pollGamepads",');
      if (index < 0) return !1;
      var setTimeoutIndex = str.indexOf("setTimeout(this.pollGamepads", index);
      if (setTimeoutIndex < 0) return !1;
      var codeBlock = str.substring(index, setTimeoutIndex),
        tmp = str.substring(setTimeoutIndex, setTimeoutIndex + 150),
        tmpPatched = tmp.replaceAll("Math.max(0,4-", "Math.max(0,window.BX_STREAM_SETTINGS.controllerPollingRate - ");
      if (str = PatcherUtils.replaceWith(str, setTimeoutIndex, tmp, tmpPatched), getGlobalPref("block.tracking")) codeBlock = codeBlock.replace("this.inputPollingIntervalStats.addValue", ""), codeBlock = codeBlock.replace("this.inputPollingDurationStats.addValue", "");
      var match = codeBlock.match(/this\.gamepadTimestamps\.set\(([A-Za-z0-9_$]+)\.index/);
      if (!match) return !1;
      var newCode = renderString(poll_gamepad_default, {
        gamepadVar: match[1]
      });
      if (codeBlock = codeBlock.replace("this.gamepadTimestamps.set", newCode + "this.gamepadTimestamps.set"), match = codeBlock.match(/let ([A-Za-z0-9_$]+)=this\.gamepadMappings\.find/), !match) return !1;
      var xCloudGamepadVar = match[1],
        inputFeedbackManager = PatcherUtils.indexOf(codeBlock, "this.inputFeedbackManager.onGamepadConnected(", 0, 1e4),
        backetIndex = PatcherUtils.indexOf(codeBlock, "}", inputFeedbackManager, 100);
      if (backetIndex < 0) return !1;
      var customizationCode = ";";
      return customizationCode += renderString(controller_customization_default, {
        xCloudGamepadVar
      }), codeBlock = PatcherUtils.insertAt(codeBlock, backetIndex, customizationCode), str = str.substring(0, index) + codeBlock + str.substring(setTimeoutIndex), str;
    },
    enableXcloudLogger(str) {
      var index = str.indexOf("this.telemetryProvider.trackErrorLike");
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "}log(", index, 1500)), index > -1 && (index = PatcherUtils.indexOf(str, "{", index, 30, !0)), index < 0) return !1;
      var newCode = `
const [logTag, logLevel, logMessage] = Array.from(arguments);
const logFunc = [console.debug, console.log, console.warn, console.error][logLevel];
logFunc(logTag, '//', logMessage);
`;
      return str = PatcherUtils.insertAt(str, index, newCode), str;
    },
    enableConsoleLogging(str) {
      var text = "static isConsoleLoggingAllowed(){";
      if (!str.includes(text)) return !1;
      return str = str.replaceAll(text, text + "return true;"), str;
    },
    playVibration(str) {
      var text = "}playVibration(e){";
      if (!str.includes(text)) return !1;
      return str = str.replaceAll(text, text + vibration_adjust_default), str;
    },
    disableGamepadDisconnectedScreen(str) {
      var index = str.indexOf('"GamepadDisconnected_Title",');
      if (index < 0) return !1;
      var constIndex = PatcherUtils.lastIndexOf(str, "const[", index, 100);
      if (constIndex < 0) return !1;
      return str = PatcherUtils.insertAt(str, constIndex, "e();return null;"), str;
    },
    patchUpdateInputConfigurationAsync(str) {
      var text = "async updateInputConfigurationAsync(e){";
      if (!str.includes(text)) return !1;
      var newCode = "e.enableTouchInput = true;";
      return str = str.replace(text, text + newCode), str;
    },
    disableStreamGate(str) {
      var index = str.indexOf('case"partially-ready":');
      if (index < 0) return !1;
      var bracketIndex = str.indexOf("=>{", index - 150) + 3;
      return str = str.substring(0, bracketIndex) + "return 0;" + str.substring(bracketIndex), str;
    },
    exposeTouchLayoutManager(str) {
      var text = "this._perScopeLayoutsStream=new";
      if (!str.includes(text)) return !1;
      var newCode = `
true;
window.BX_EXPOSED["touchLayoutManager"] = this;
window.dispatchEvent(new Event("${BxEvent.TOUCH_LAYOUT_MANAGER_READY}"));
`;
      return str = str.replace(text, newCode + text), str;
    },
    patchBabylonRendererClass(str) {
      var index = str.indexOf(".current.render(),");
      if (index < 0) return !1;
      index -= 1;
      var newCode = `
if (window.BX_EXPOSED.stopTakRendering) {try {document.getElementById('BabylonCanvasContainer-main')?.parentElement.classList.add('bx-offscreen');${str[index]}.current.dispose();} catch (e) {}window.BX_EXPOSED.stopTakRendering = false;return;}
`;
      return str = str.substring(0, index) + newCode + str.substring(index), str;
    },
    supportLocalCoOp(str) {
      var text = "this.gamepadMappingsToSend=[],";
      if (!str.includes(text)) return !1;
      var newCode = `true; ${local_co_op_enable_default}; true,`;
      return str = str.replace(text, text + newCode), str;
    },
    forceFortniteConsole(str) {
      var text = "sendTouchInputEnabledMessage(e){";
      if (!str.includes(text)) return !1;
      var newCode = "window.location.pathname.includes('/launch/fortnite/') && (e = false);";
      return str = str.replace(text, text + newCode), str;
    },
    disableTakRenderer(str) {
      var text = "const{TakRenderer:";
      if (!str.includes(text)) return !1;
      var autoOffCode = "";
      if (getGlobalPref("touchController.mode") === "off") autoOffCode = "return;";else if (getGlobalPref("touchController.autoOff")) autoOffCode = `
const gamepads = window.navigator.getGamepads();
let gamepadFound = false;
for (let gamepad of gamepads) {if (gamepad && gamepad.connected) {gamepadFound = true;break;}}
if (gamepadFound) {return;}
`;
      var newCode = `
${autoOffCode}
const titleInfo = window.BX_EXPOSED.getTitleInfo();
if (titleInfo && !titleInfo.details.hasTouchSupport && !titleInfo.details.hasFakeTouchSupport) {return;}
`;
      return str = str.replace(text, newCode + text), str;
    },
    streamCombineSources(str) {
      var text = "this.useCombinedAudioVideoStream=!!this.deviceInformation.isTizen";
      if (!str.includes(text)) return !1;
      return str = str.replace(text, "this.useCombinedAudioVideoStream=true"), str;
    },
    patchStreamHud(str) {
      var index = str.indexOf("({onCollapse:");
      if (index < 0) return !1;
      try {
        if (!PatcherUtils.findAndParseParams(str, index, 1000)) return !1;
        var canShowTakHUDVar = PatcherUtils.getVariableNameAfter(str, PatcherUtils.indexOf(str, "canShowTakHUD", index, 500, !0) + 1),
          guideUIVar = PatcherUtils.getVariableNameAfter(str, PatcherUtils.indexOf(str, "guideUI", index, 500, !0) + 1),
          onShowStreamMenuVar = PatcherUtils.getVariableNameAfter(str, PatcherUtils.indexOf(str, "onShowStreamMenu", index, 500, !0) + 1),
          offsetVar = PatcherUtils.getVariableNameAfter(str, PatcherUtils.indexOf(str, "offset", index, 500, !0) + 1),
          newCode = renderString(stream_hud_default, {
            guideUI: guideUIVar,
            onShowStreamMenu: onShowStreamMenuVar,
            offset: offsetVar
          });
        if (getGlobalPref("touchController.mode") === "off") newCode += `${canShowTakHUDVar} = false;`;
        var bracketIndex = PatcherUtils.indexOf(str, "}){", index, 500, !0);
        return str = PatcherUtils.insertAt(str, bracketIndex, newCode), str;
      } catch (e) {
        return !1;
      }
    },
    broadcastPollingMode(str) {
      var text = ".setPollingMode=e=>{";
      if (!str.includes(text)) return !1;
      var newCode = `
window.BX_STREAM_SETTINGS.xCloudPollingMode = e.toLowerCase();
BxEvent.dispatch(window, BxEvent.XCLOUD_POLLING_MODE_CHANGED);
`;
      return str = str.replace(text, text + newCode), str;
    },
    patchGamepadPolling(str) {
      var index = str.indexOf(".shouldHandleGamepadInput)())return void");
      if (index < 0) return !1;
      return index = str.indexOf("{", index - 20) + 1, str = str.substring(0, index) + "if (window.BX_EXPOSED.disableGamepadPolling) return;" + str.substring(index), str;
    },
    patchXcloudTitleInfo(str) {
      var text = "async cloudConnect",
        index = str.indexOf(text);
      if (index < 0) return !1;
      var backetIndex = str.indexOf("{", index),
        params = str.substring(index, backetIndex).match(/\(([^)]+)\)/)[1];
      if (!params) return !1;
      var titleInfoVar = params.split(",")[0],
        newCode = `
${titleInfoVar} = window.BX_EXPOSED.modifyTitleInfo(${titleInfoVar});
BxLogger.info('patchXcloudTitleInfo', ${titleInfoVar});
`;
      return str = str.substring(0, backetIndex + 1) + newCode + str.substring(backetIndex + 1), str;
    },
    patchRemotePlayMkb(str) {
      var text = "async homeConsoleConnect",
        index = str.indexOf(text);
      if (index < 0) return !1;
      var backetIndex = str.indexOf("{", index),
        params = str.substring(index, backetIndex).match(/\(([^)]+)\)/)[1];
      if (!params) return !1;
      var configsVar = params.split(",")[1],
        newCode = `
Object.assign(${configsVar}.inputConfiguration, {enableMouseInput: false,enableKeyboardInput: false,enableAbsoluteMouse: false,});
BxLogger.info('patchRemotePlayMkb', ${configsVar});
`;
      return str = str.substring(0, backetIndex + 1) + newCode + str.substring(backetIndex + 1), str;
    },
    patchAudioMediaStream(str) {
      var text = ".srcObject=this.audioMediaStream,";
      if (!str.includes(text)) return !1;
      var newCode = "window.BX_EXPOSED.setupGainNode(arguments[1], this.audioMediaStream),";
      return str = str.replace(text, text + newCode), str;
    },
    patchCombinedAudioVideoMediaStream(str) {
      var text = ".srcObject=this.combinedAudioVideoStream";
      if (!str.includes(text)) return !1;
      var newCode = ",window.BX_EXPOSED.setupGainNode(arguments[0], this.combinedAudioVideoStream)";
      return str = str.replace(text, text + newCode), str;
    },
    patchTouchControlDefaultOpacity(str) {
      var text = "opacityMultiplier:1";
      if (!str.includes(text)) return !1;
      var newCode = `opacityMultiplier: ${(getGlobalPref("touchController.opacity.default") / 100).toFixed(1)}`;
      return str = str.replace(text, newCode), str;
    },
    patchShowSensorControls(str) {
      var text = ",{shouldShowSensorControls:";
      if (!str.includes(text)) return !1;
      var newCode = ",{shouldShowSensorControls: (window.BX_EXPOSED && window.BX_EXPOSED.shouldShowSensorControls) ||";
      return str = str.replace(text, newCode), str;
    },
    exposeStreamSession(str) {
      var text = ",this._connectionType=";
      if (!str.includes(text)) return !1;
      var newCode = `;
${expose_stream_session_default}
true` + text;
      return str = str.replace(text, newCode), str;
    },
    skipFeedbackDialog(str) {
      var index = str.indexOf("}shouldTransitionToFeedback(");
      if (index >= 0 && (index = PatcherUtils.indexOf(str, "}){", index, 200, !0)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index, "return !1;"), str;
    },
    enableNativeMkb(str) {
      var index = str.indexOf(".mouseSupported&&");
      if (index < 0) return !1;
      var varName = str.charAt(index - 1),
        text = `${varName}.mouseSupported&&${varName}.keyboardSupported&&${varName}.fullscreenSupported;`;
      if (!str.includes(text)) return !1;
      return str = str.replace(text, text + "return true;"), str;
    },
    patchMouseAndKeyboardEnabled(str) {
      var text = "get mouseAndKeyboardEnabled(){";
      if (!str.includes(text)) return !1;
      return str = str.replace(text, text + "return true;"), str;
    },
    exposeInputChannel(str) {
      var text = '()(this,"flushData",(';
      if (!str.includes(text)) return !1;
      return str = str.replace(text, '()(window.BX_EXPOSED.inputChannel = this, "flushData", ('), str;
    },
    disableNativeRequestPointerLock(str) {
      var text = "async requestPointerLock(){";
      if (!str.includes(text)) return !1;
      return str = str.replace(text, text + "return;"), str;
    },
    patchRequestInfoCrash(str) {
      var text = 'if(!e)throw new Error("RequestInfo.origin is falsy");';
      if (!str.includes(text)) return !1;
      return str = str.replace(text, 'if (!e) e = "https://www.xbox.com";'), str;
    },
    exposeDialogRoutes(str) {
      var text = "return{goBack:function(){";
      if (!str.includes(text)) return !1;
      return str = str.replace(text, "return window.BX_EXPOSED.dialogRoutes = {goBack:function(){"), str;
    },
    enableTvRoutes(str) {
      var index = str.indexOf(".LoginDeviceCode.path,");
      if (index < 0) return !1;
      var match = /render:.*?jsx\)\(([^,]+),/.exec(str.substring(index, index + 100));
      if (!match) return !1;
      var funcName = match[1];
      if (index = str.indexOf(`const ${funcName}=({children`), index > -1 && (index = PatcherUtils.indexOf(str, "return ", 300)), index > -1 && (index = PatcherUtils.indexOf(str, "?", 100)), index < 0) return !1;
      return str = str.substring(0, index) + "|| true" + str.substring(index), str;
    },
    ignoreNewsSection(str) {
      var index = str.indexOf('("CarouselRow"))');
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "const ", index, 200)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index, "return null;"), str;
    },
    ignorePlayWithFriendsSection(str) {
      var index = str.indexOf('location:"PlayWithFriendsRow",');
      if (index < 0) return !1;
      if (index = PatcherUtils.lastIndexOf(str, "=>", index, 50), index < 0) return !1;
      return str = PatcherUtils.replaceWith(str, index, "=>", "=> true ? null :"), str;
    },
    ignoreAllGamesSection(str) {
      var index = str.indexOf('className:"AllGamesRow-module__allGamesRowContainer');
      if (index > -1 && (index = PatcherUtils.indexOf(str, "grid:!0,", index, 1500)), index > -1 && (index = PatcherUtils.lastIndexOf(str, "(0,", index, 70)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index, "true ? null :"), str;
    },
    ignoreByogSection(str) {
      var index = str.indexOf('"ByogRow-module__container');
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "return", index, 100)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index, "return null;"), str;
    },
    ignorePlayWithTouchSection(str) {
      var index = str.indexOf('("Play_With_Touch"),');
      if (index < 0) return !1;
      if (index = PatcherUtils.lastIndexOf(str, "const ", index, 30), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index, "return null;"), str;
    },
    ignoreSiglSections(str) {
      var index = str.indexOf("SiglRow-module__heroCard___");
      if (index >= 0 && (index = PatcherUtils.lastIndexOf(str, "const[", index, 300)), index < 0) return !1;
      var params = PatcherUtils.findAndParseParams(str, index - 500, 500);
      if (!params || !params.id) return !1;
      var PREF_HIDE_SECTIONS = getGlobalPref("ui.hideSections"),
        siglIds = [],
        sections = {
          "native-mkb": "8fa264dd-124f-4af3-97e8-596fcdf4b486",
          "most-popular": "e7590b22-e299-44db-ae22-25c61405454c",
          "leaving-soon": "393f05bf-e596-4ef6-9487-6d4fa0eab987",
          "recently-added": "44a55037-770f-4bbf-bde5-a9fa27dba1da"
        };
      var _iterator11 = _createForOfIteratorHelper(PREF_HIDE_SECTIONS),
        _step11;
      try {
        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
          var section = _step11.value;
          var galleryId = sections[section];
          galleryId && siglIds.push(galleryId);
        }
      } catch (err) {
        _iterator11.e(err);
      } finally {
        _iterator11.f();
      }
      var checkSyntax = siglIds.map(item2 => `${params.id} === "${item2}"`).join(" || "),
        newCode = `if (${params.id} && (${checkSyntax})) return null;`;
      return str = PatcherUtils.insertAt(str, index, newCode), str;
    },
    ignoreGenresSection(str) {
      var index = str.indexOf('="GenresRow"');
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "{", index)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index + 1, "return null;"), str;
    },
    overrideStorageGetSettings(str) {
      var text = "}getSetting(e){";
      if (!str.includes(text)) return !1;
      var newCode = `
// console.log('setting', this.baseStorageKey, e);
if (this.baseStorageKey in window.BX_EXPOSED.overrideSettings) {const settings = window.BX_EXPOSED.overrideSettings[this.baseStorageKey];if (e in settings) {return settings[e];}}
`;
      return str = str.replace(text, text + newCode), str;
    },
    alwaysShowStreamHud(str) {
      var index = str.indexOf(",{onShowStreamMenu:");
      if (index < 0) return !1;
      if (index = str.indexOf("&&(0,", index - 100), index < 0) return !1;
      var commaIndex = str.indexOf(",", index - 10);
      return str = str.substring(0, commaIndex) + ",true" + str.substring(index), str;
    },
    patchSetCurrentFocus(str) {
      var index = str.indexOf(".setCurrentFocus=(");
      if (index < 0) return !1;
      return index = str.indexOf("{", index) + 1, str = PatcherUtils.insertAt(str, index, "e && BxEvent.dispatch(window, BxEvent.NAVIGATION_FOCUS_CHANGED, { element: e });"), str;
    },
    detectProductDetailPage(str) {
      var index = str.indexOf('{location:"ProductDetailPage",');
      if (index >= 0 && (index = PatcherUtils.lastIndexOf(str, "return", index, 200)), index < 0) return !1;
      return str = str.substring(0, index) + 'BxEvent.dispatch(window, BxEvent.XCLOUD_RENDERING_COMPONENT, { component: "product-detail" });' + str.substring(index), str;
    },
    detectBrowserRouterReady(str) {
      var index = str.indexOf("{history:this.history,");
      if (index >= 0 && (index = PatcherUtils.lastIndexOf(str, "return", index, 100)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index, "window.BxEvent.dispatch(window, window.BxEvent.XCLOUD_ROUTER_HISTORY_READY, {history: this.history});"), str;
    },
    guideAchievementsDefaultLocked(str) {
      var index = str.indexOf("FilterButton-module__container");
      if (index >= 0 && (index = PatcherUtils.lastIndexOf(str, '"All"', index, 150)), index < 0) return !1;
      if (str = PatcherUtils.replaceWith(str, index, '"All"', '"Locked"'), index = str.indexOf('"Guide_Achievements_Unlocked_Empty","Guide_Achievements_Locked_Empty"'), index >= 0 && (index = PatcherUtils.indexOf(str, '"All"', index, 250)), index < 0) return !1;
      return str = PatcherUtils.replaceWith(str, index, '"All"', '"Locked"'), str;
    },
    disableTouchContextMenu(str) {
      var index = str.indexOf('.addEventListener("touchstart",');
      if (index >= 0 && (index = PatcherUtils.indexOf(str, '.addEventListener("touchend"', index, 200)), index >= 0 && (index = PatcherUtils.lastIndexOf(str, "return ", index, 50)), index < 0) return !1;
      return str = PatcherUtils.replaceWith(str, index, "return", "return () => {};"), str;
    },
    modifyPreloadedState(str) {
      var text = "=window.__PRELOADED_STATE__;";
      if (!str.includes(text)) return !1;
      return str = str.replace(text, "=window.BX_EXPOSED.modifyPreloadedState(window.__PRELOADED_STATE__);"), str;
    },
    homePageBeforeLoad(str) {
      return PatcherUtils.patchBeforePageLoad(str, "home");
    },
    productDetailPageBeforeLoad(str) {
      return PatcherUtils.patchBeforePageLoad(str, "product-detail");
    },
    streamPageBeforeLoad(str) {
      return PatcherUtils.patchBeforePageLoad(str, "stream");
    },
    remotePlayStreamPageBeforeLoad(str) {
      return PatcherUtils.patchBeforePageLoad(str, "remote-play-stream");
    },
    disableAbsoluteMouse(str) {
      var text = "sendAbsoluteMouseCapableMessage(e){";
      if (!str.includes(text)) return !1;
      return str = str.replace(text, text + "return;"), str;
    },
    changeNotificationsSubscription(str) {
      var text = ";buildSubscriptionQueryParamsForNotifications(",
        index = str.indexOf(text);
      if (index < 0) return !1;
      index += text.length;
      var subsVar = str[index];
      index = str.indexOf("{", index) + 1;
      var blockFeatures = getGlobalPref("block.features"),
        filters = [];
      if (blockFeatures.includes("notifications-invites")) filters.push("GameInvite", "PartyInvite");
      if (blockFeatures.includes("friends")) filters.push("Follower");
      if (blockFeatures.includes("notifications-achievements")) filters.push("AchievementUnlock");
      var newCode = `
let subs = ${subsVar};
subs = subs.filter(val => !${JSON.stringify(filters)}.includes(val));
${subsVar} = subs;
`;
      return str = PatcherUtils.insertAt(str, index, newCode), str;
    },
    exposeReactCreateComponent(str) {
      var index = str.indexOf(".prototype.isReactComponent={}");
      if (index > -1 && (index = PatcherUtils.indexOf(str, ".createElement=", index)), index < 0) return !1;
      if (str = PatcherUtils.insertAt(str, index - 1, "window.BX_EXPOSED.reactCreateElement="), index = PatcherUtils.indexOf(str, ".useEffect=", index), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index - 1, "window.BX_EXPOSED.reactUseEffect="), str;
    },
    gameCardCustomIcons(str) {
      var initialIndex = str.indexOf("const{supportedInputIcons:");
      if (initialIndex < 0) return !1;
      var returnIndex = PatcherUtils.lastIndexOf(str, "return ", str.indexOf("SupportedInputsBadge"));
      if (returnIndex < 0) return !1;
      var productIdIndex = PatcherUtils.lastIndexOf(str, ",productId:", initialIndex, 300);
      if (productIdIndex < 0) return !1;
      var params = PatcherUtils.findAndParseParams(str, productIdIndex - 200, 400);
      if (!params || !params.productId) return !1;
      var productIdVar = params.productId,
        supportedInputIconsVar = PatcherUtils.getVariableNameAfter(str, PatcherUtils.indexOf(str, "supportedInputIcons:", initialIndex, 100, !0));
      if (!supportedInputIconsVar) return !1;
      var newCode = renderString(game_card_icons_default, {
        productId: productIdVar,
        supportedInputIcons: supportedInputIconsVar
      });
      return str = PatcherUtils.insertAt(str, returnIndex, newCode), str;
    },
    setImageQuality(str) {
      var index = str.indexOf("const{size:{width:");
      if (index > -1 && (index = PatcherUtils.indexOf(str, "=new URLSearchParams", index, 500)), index < 0) return !1;
      var paramVar = PatcherUtils.getVariableNameBefore(str, index);
      if (!paramVar) return !1;
      index = PatcherUtils.indexOf(str, "return", index, 200);
      var newCode = `${paramVar}.set('q', ${getGlobalPref("ui.imageQuality")});`;
      return str = PatcherUtils.insertAt(str, index, newCode), str;
    },
    setBackgroundImageQuality(str) {
      var index = str.indexOf("}?w=${");
      if (index > -1 && (index = PatcherUtils.indexOf(str, "}", index + 1, 10, !0)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index, `&q=${getGlobalPref("ui.imageQuality")}`), str;
    },
    injectHeaderUseEffect(str) {
      var index = str.indexOf('className:"Header-module__header');
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "return", index, 300)), index < 0) return !1;
      return PatcherUtils.injectUseEffect(str, index, "Script", "ui.header.rendered");
    },
    injectErrorPageUseEffect(str) {
      var index = str.indexOf('"PureErrorPage-module__container');
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "})=>(0,", index, 200)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index + 4, "{return "), str = PatcherUtils.injectUseEffect(str, index + 5, "Script", "ui.error.rendered"), str += "}", str;
    },
    injectStreamMenuUseEffect(str) {
      var index = str.indexOf('"StreamMenu-module__container');
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "return", index, 200)), index < 0) return !1;
      return PatcherUtils.injectUseEffect(str, index, "Stream", "ui.streamMenu.rendered");
    },
    injectGuideHomeUseEffect(str) {
      var index = str.indexOf('"HomeLandingPage-module__authenticatedContentContainer');
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "return", index, 200)), index < 0) return !1;
      return PatcherUtils.injectUseEffect(str, index, "Script", "ui.guideHome.rendered");
    },
    injectCreatePortal(str) {
      var index = str.indexOf(".createPortal=function");
      if (index > -1 && (index = PatcherUtils.indexOf(str, "{", index, 50, !0)), index < 0) return !1;
      return str = PatcherUtils.insertAt(str, index, create_portal_default), str;
    },
    injectAchievementsProgressUseEffect(str) {
      var index = str.indexOf('"AchievementsButton-module__progressBarContainer');
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "return", index, 200)), index < 0) return !1;
      return PatcherUtils.injectUseEffect(str, index, "Script", "ui.guideAchievementProgress.rendered");
    },
    injectAchievementsDetailUseEffect(str) {
      var index = str.indexOf("GuideAchievementDetail.useParams()");
      if (index > -1 && (index = PatcherUtils.lastIndexOf(str, "const", index, 200)), index < 0) return !1;
      return PatcherUtils.injectUseEffect(str, index, "Script", "ui.guideAchievementDetail.rendered");
    },
    patchCustomInputIcon(str) {
      var index = str.indexOf('.MouseAndKeyboard="MouseAndKeyboard"');
      if (index < 0) return !1;
      var productIdMatch = /const (\w+)=(\w+)=>{/.exec(str.substring(index, index + 200));
      if (!productIdMatch) return !1;
      str = str.replace(productIdMatch[0], productIdMatch[0] + `const productId = ${productIdMatch[2]};`);
      var match = /(\w+)&&(\w+\.push\(\w+\.Touch\))/.exec(str);
      if (!match) return !1;
      if (str = str.replace(match[0], `(${match[1]} || window.BX_EXPOSED.hasCustomTouchControl(productId)) && ${match[2]}`), match = /(\w+)&&(\w+\.push\(\w+\.MouseAndKeyboard\))/.exec(str), match) str = str.replace(match[0], `(${match[1]} || window.BX_EXPOSED.hasCustomNativeMkb(productId)) && ${match[2]}`);
      return str;
    }
  },
  PATCH_ORDERS = PatcherUtils.filterPatches([...(AppInterface && getGlobalPref("nativeMkb.mode") === "on" ? ["enableNativeMkb", "disableAbsoluteMouse"] : []), "exposeReactCreateComponent", "injectCreatePortal", "broadcastPollingMode", getGlobalPref("ui.gameCard.waitTime.show") && "patchSetCurrentFocus", "patchGamepadPolling", "modifyPreloadedState", "detectBrowserRouterReady", "exposeStreamSession", "supportLocalCoOp", "disableStreamGate", "exposeDialogRoutes", ...(getGlobalPref("ui.imageQuality") < 90 ? ["setImageQuality"] : []), "patchRequestInfoCrash", "injectErrorPageUseEffect", "streamPageBeforeLoad", "remotePlayStreamPageBeforeLoad", "injectGuideHomeUseEffect", "injectAchievementsProgressUseEffect", "injectAchievementsDetailUseEffect", "guideAchievementsDefaultLocked", "injectHeaderUseEffect", "homePageBeforeLoad", "patchCustomInputIcon", "gameCardCustomIcons", "productDetailPageBeforeLoad", "enableTvRoutes", "overrideStorageGetSettings", getGlobalPref("ui.layout") !== "default" && "websiteLayout", getGlobalPref("game.fortnite.forceConsole") && "forceFortniteConsole", ...(STATES.userAgent.capabilities.touch ? ["disableTouchContextMenu"] : []), ...(getGlobalPref("block.tracking") ? ["disableAiTrack", "blockWebRtcStatsCollector", "disableIndexDbLogging", "disableTelemetryProvider"] : []), ...(!getGlobalPref("block.features").includes("remote-play") ? ["remotePlayKeepAlive", "remotePlayDisableAchievementToast", STATES.userAgent.capabilities.touch && "patchUpdateInputConfigurationAsync"] : []), ...(BX_FLAGS.EnableXcloudLogging ? ["enableConsoleLogging", "enableXcloudLogger"] : [])]),
  hideSections = getGlobalPref("ui.hideSections"),
  HOME_PAGE_PATCH_ORDERS = PatcherUtils.filterPatches([hideSections.includes("genres") && "ignoreGenresSection", !getGlobalPref("block.features").includes("byog") && hideSections.includes("byog") && "ignoreByogSection", STATES.browser.capabilities.touch && hideSections.includes("touch") && "ignorePlayWithTouchSection", getGlobalPref("ui.imageQuality") < 90 && "setBackgroundImageQuality", hideSections.some(value => ["native-mkb", "most-popular"].includes(value)) && "ignoreSiglSections", hideSections.includes("news") && "ignoreNewsSection", (getGlobalPref("block.features").includes("friends") || hideSections.includes("friends")) && "ignorePlayWithFriendsSection", hideSections.includes("all-games") && "ignoreAllGamesSection", ...(blockSomeNotifications() ? ["changeNotificationsSubscription"] : [])]),
  STREAM_PAGE_PATCH_ORDERS = PatcherUtils.filterPatches(["exposeInputChannel", "patchXcloudTitleInfo", "disableGamepadDisconnectedScreen", "patchStreamHud", "playVibration", "alwaysShowStreamHud", "injectStreamMenuUseEffect", getGlobalPref("audio.volume.booster.enabled") && !getGlobalPref("stream.video.combineAudio") && "patchAudioMediaStream", getGlobalPref("audio.volume.booster.enabled") && getGlobalPref("stream.video.combineAudio") && "patchCombinedAudioVideoMediaStream", getGlobalPref("ui.feedbackDialog.disabled") && "skipFeedbackDialog", ...(STATES.userAgent.capabilities.touch ? [getGlobalPref("touchController.mode") === "all" && "patchShowSensorControls", getGlobalPref("touchController.mode") === "all" && "exposeTouchLayoutManager", (getGlobalPref("touchController.mode") === "off" || getGlobalPref("touchController.autoOff")) && "disableTakRenderer", getGlobalPref("touchController.opacity.default") !== 100 && "patchTouchControlDefaultOpacity", getGlobalPref("touchController.mode") !== "off" && (getGlobalPref("mkb.enabled") || getGlobalPref("nativeMkb.mode") === "on") && "patchBabylonRendererClass"] : []), "patchPollGamepads", getGlobalPref("stream.video.combineAudio") && "streamCombineSources", ...(!getGlobalPref("block.features").includes("remote-play") ? ["remotePlayPostStreamRedirectUrl", "patchRemotePlayMkb"] : []), ...(AppInterface && getGlobalPref("nativeMkb.mode") === "on" ? ["patchMouseAndKeyboardEnabled", "disableNativeRequestPointerLock"] : [])]),
  PRODUCT_DETAIL_PAGE_PATCH_ORDERS = PatcherUtils.filterPatches(["detectProductDetailPage"]),
  ALL_PATCHES = [...PATCH_ORDERS, ...HOME_PAGE_PATCH_ORDERS, ...STREAM_PAGE_PATCH_ORDERS, ...PRODUCT_DETAIL_PAGE_PATCH_ORDERS];
class Patcher {
  static patchPage(page) {
    var remaining = Patcher.remainingPatches[page];
    if (!remaining) return;
    PATCH_ORDERS = PATCH_ORDERS.concat(remaining), delete Patcher.remainingPatches[page];
  }
  static patchNativeBind() {
    var nativeBind = Function.prototype.bind;
    Function.prototype.bind = function () {
      var valid = !1;
      if (this.name.length <= 2 && arguments.length === 2 && arguments[0] === null) {
        if (arguments[1] === 0 || typeof arguments[1] === "function") valid = !0;
      }
      if (!valid) return nativeBind.apply(this, arguments);
      if (typeof arguments[1] === "function") BxLogger.info(LOG_TAG2, "Restored Function.prototype.bind()"), Function.prototype.bind = nativeBind;
      var orgFunc = this,
        newFunc = (a, item2) => {
          Patcher.checkChunks(item2), orgFunc(a, item2);
        };
      return nativeBind.apply(newFunc, arguments);
    };
  }
  static checkChunks(item) {
    var patchesToCheck,
      appliedPatches,
      chunkData = item[1],
      patchesMap = {},
      patcherCache = PatcherCache.getInstance();
    for (var chunkId in chunkData) {
      appliedPatches = [];
      var cachedPatches = patcherCache.getPatches(chunkId);
      if (cachedPatches) patchesToCheck = cachedPatches.slice(0), patchesToCheck.push(...PATCH_ORDERS);else patchesToCheck = PATCH_ORDERS.slice(0);
      if (!patchesToCheck.length) continue;
      var func = chunkData[chunkId],
        funcStr = func.toString(),
        patchedFuncStr = funcStr,
        modified = !1,
        chunkAppliedPatches = [];
      var _loop2 = function _loop2(_patchIndex) {
          var patchName = patchesToCheck[_patchIndex];
          if (appliedPatches.indexOf(patchName) > -1) {
            patchIndex = _patchIndex;
            return 0;
          } // continue
          if (!PATCHES[patchName]) {
            patchIndex = _patchIndex;
            return 0;
          } // continue
          var tmpStr = PATCHES[patchName].call(null, patchedFuncStr);
          if (!tmpStr) {
            patchIndex = _patchIndex;
            return 0;
          } // continue
          modified = !0, patchedFuncStr = tmpStr, appliedPatches.push(patchName), chunkAppliedPatches.push(patchName), patchesToCheck.splice(_patchIndex, 1), _patchIndex--, PATCH_ORDERS = PATCH_ORDERS.filter(item2 => item2 != patchName);
          patchIndex = _patchIndex;
        },
        _ret2;
      for (var patchIndex = 0; patchIndex < patchesToCheck.length; patchIndex++) {
        _ret2 = _loop2(patchIndex);
        if (_ret2 === 0) continue;
      }
      if (modified) {
        BxLogger.info(LOG_TAG2, `âœ… [${chunkId}] ${chunkAppliedPatches.join(", ")}`), PATCH_ORDERS.length && BxLogger.info(LOG_TAG2, "Remaining patches", PATCH_ORDERS), BX_FLAGS.Debug && console.time(LOG_TAG2);
        try {
          chunkData[chunkId] = eval(patchedFuncStr);
        } catch (e) {
          if (e instanceof Error) BxLogger.error(LOG_TAG2, "Error", appliedPatches, e.message, patchedFuncStr);
        }
        BX_FLAGS.Debug && console.timeEnd(LOG_TAG2);
      }
      if (appliedPatches.length) patchesMap[chunkId] = appliedPatches;
    }
    if (Object.keys(patchesMap).length) patcherCache.saveToCache(patchesMap);
  }
  static init() {
    Patcher.patchNativeBind();
  }
}
_defineProperty(Patcher, "remainingPatches", {
  home: HOME_PAGE_PATCH_ORDERS,
  stream: STREAM_PAGE_PATCH_ORDERS,
  "remote-play-stream": STREAM_PAGE_PATCH_ORDERS,
  "product-detail": PRODUCT_DETAIL_PAGE_PATCH_ORDERS
});
class PatcherCache {
  constructor() {
    _defineProperty(this, "KEY_CACHE", "BetterXcloud.Patches.Cache");
    _defineProperty(this, "KEY_SIGNATURE", "BetterXcloud.Patches.Cache.Signature");
    _defineProperty(this, "CACHE", void 0);
    this.checkSignature(), this.CACHE = JSON.parse(window.localStorage.getItem(this.KEY_CACHE) || "{}"), BxLogger.info(LOG_TAG2, "Cache", this.CACHE);
    var pathName = window.location.pathname;
    if (pathName.includes("/play/consoles/launch/")) Patcher.patchPage("remote-play-stream");else if (pathName.includes("/play/launch/")) Patcher.patchPage("stream");else if (pathName.includes("/play/games/")) Patcher.patchPage("product-detail");else if (pathName.endsWith("/play") || pathName.endsWith("/play/")) Patcher.patchPage("home");
    PATCH_ORDERS = this.cleanupPatches(PATCH_ORDERS), STREAM_PAGE_PATCH_ORDERS = this.cleanupPatches(STREAM_PAGE_PATCH_ORDERS), PRODUCT_DETAIL_PAGE_PATCH_ORDERS = this.cleanupPatches(PRODUCT_DETAIL_PAGE_PATCH_ORDERS), BxLogger.info(LOG_TAG2, "PATCH_ORDERS", PATCH_ORDERS.slice(0));
  }
  getSignature() {
    var _document$querySelect3, _document$querySelect4, _document$querySelect5, _document$querySelect6;
    var scriptVersion = SCRIPT_VERSION,
      patches = JSON.stringify(ALL_PATCHES),
      clientHash = "",
      $link = document.querySelector('link[data-chunk="client"][as="script"][href*="/client."]');
    if ($link) {
      var _match = /\/client\.([^\.]+)\.js/.exec($link.href);
      _match && (clientHash = _match[1]);
    }
    var webVersion = (_document$querySelect3 = (_document$querySelect4 = document.querySelector("meta[name=gamepass-app-version]")) === null || _document$querySelect4 === void 0 ? void 0 : _document$querySelect4.content) !== null && _document$querySelect3 !== void 0 ? _document$querySelect3 : "",
      webVersionDate = (_document$querySelect5 = (_document$querySelect6 = document.querySelector("meta[name=gamepass-app-date]")) === null || _document$querySelect6 === void 0 ? void 0 : _document$querySelect6.content) !== null && _document$querySelect5 !== void 0 ? _document$querySelect5 : "";
    return `${scriptVersion}:${clientHash}:${webVersion}:${webVersionDate}:${hashCode(patches)}`;
  }
  clear() {
    window.localStorage.removeItem(this.KEY_CACHE), this.CACHE = {};
  }
  checkSignature() {
    var storedSig = window.localStorage.getItem(this.KEY_SIGNATURE) || 0,
      currentSig = this.getSignature();
    if (currentSig !== storedSig) BxLogger.warning(LOG_TAG2, "Signature changed"), window.localStorage.setItem(this.KEY_SIGNATURE, currentSig.toString()), this.clear();else BxLogger.info(LOG_TAG2, "Signature unchanged");
  }
  cleanupPatches(patches) {
    return patches.filter(item2 => {
      for (var id in this.CACHE) if (this.CACHE[id].includes(item2)) return !1;
      return !0;
    });
  }
  getPatches(id) {
    return this.CACHE[id];
  }
  saveToCache(subCache) {
    for (var id in subCache) {
      var patchNames = subCache[id],
        data = this.CACHE[id];
      if (!data) this.CACHE[id] = patchNames;else {
        var _iterator12 = _createForOfIteratorHelper(patchNames),
          _step12;
        try {
          for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
            var patchName = _step12.value;
            if (!data.includes(patchName)) data.push(patchName);
          }
        } catch (err) {
          _iterator12.e(err);
        } finally {
          _iterator12.f();
        }
      }
    }
    window.localStorage.setItem(this.KEY_CACHE, JSON.stringify(this.CACHE));
  }
}
_PatcherCache = PatcherCache;
_defineProperty(PatcherCache, "instance", void 0);
_defineProperty(PatcherCache, "getInstance", () => {
  var _PatcherCache$instanc;
  return (_PatcherCache$instanc = _PatcherCache.instance) !== null && _PatcherCache$instanc !== void 0 ? _PatcherCache$instanc : _PatcherCache.instance = new _PatcherCache();
});
class FullscreenText {
  constructor() {
    _defineProperty(this, "LOG_TAG", "FullscreenText");
    _defineProperty(this, "$text", void 0);
    BxLogger.info(this.LOG_TAG, "constructor()"), this.$text = CE("div", {
      class: "bx-fullscreen-text bx-gone"
    }), document.documentElement.appendChild(this.$text);
  }
  show(msg) {
    document.body.classList.add("bx-no-scroll"), this.$text.classList.remove("bx-gone"), this.$text.textContent = msg;
  }
  hide() {
    document.body.classList.remove("bx-no-scroll"), this.$text.classList.add("bx-gone");
  }
}
_FullscreenText = FullscreenText;
_defineProperty(FullscreenText, "instance", void 0);
_defineProperty(FullscreenText, "getInstance", () => {
  var _FullscreenText$insta;
  return (_FullscreenText$insta = _FullscreenText.instance) !== null && _FullscreenText$insta !== void 0 ? _FullscreenText$insta : _FullscreenText.instance = new _FullscreenText();
});
class BaseProfileManagerDialog extends NavigationDialog {
  constructor(title, presetsDb) {
    super();
    _defineProperty(this, "$container", void 0);
    _defineProperty(this, "title", void 0);
    _defineProperty(this, "presetsDb", void 0);
    _defineProperty(this, "allPresets", void 0);
    _defineProperty(this, "currentPresetId", null);
    _defineProperty(this, "activatedPresetId", null);
    _defineProperty(this, "$presets", void 0);
    _defineProperty(this, "$header", void 0);
    _defineProperty(this, "$defaultNote", void 0);
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "$btnRename", void 0);
    _defineProperty(this, "$btnDelete", void 0);
    this.title = title, this.presetsDb = presetsDb;
  }
  renderSummary(presetId) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34() {
      return _regenerator().w(function (_context34) {
        while (1) switch (_context34.n) {
          case 0:
            return _context34.a(2, null);
        }
      }, _callee34);
    }))();
  }
  updateButtonStates() {
    var isDefaultPreset = this.currentPresetId === null || this.currentPresetId <= 0;
    this.$btnRename.disabled = isDefaultPreset, this.$btnDelete.disabled = isDefaultPreset, this.$defaultNote.classList.toggle("bx-gone", !isDefaultPreset);
  }
  renderPresetsList() {
    var _this24 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35() {
      var _t13;
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.n) {
          case 0:
            _t13 = _this24;
            _context35.n = 1;
            return _this24.presetsDb.getPresets();
          case 1:
            _t13.allPresets = _context35.v;
            if (!(_this24.currentPresetId === null)) {
              _context35.n = 2;
              break;
            }
            _this24.currentPresetId = _this24.allPresets.default[0];
          case 2:
            renderPresetsList(_this24.$presets, _this24.allPresets, _this24.activatedPresetId, {
              selectedIndicator: !0
            });
          case 3:
            return _context35.a(2);
        }
      }, _callee35);
    }))();
  }
  promptNewName(action) {
    var value = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
    var newName = "";
    while (!newName) {
      if (newName = prompt(`[${action}] ${t("prompt-preset-name")}`, value), newName === null) return !1;
      newName = newName.trim();
    }
    return newName ? newName : !1;
  }
  renderDialog() {
    var _this25 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee40() {
      var $select, $header;
      return _regenerator().w(function (_context40) {
        while (1) switch (_context40.n) {
          case 0:
            _this25.$presets = CE("select", {
              class: "bx-full-width",
              tabindex: -1
            });
            $select = BxSelectElement.create(_this25.$presets);
            $select.addEventListener("input", e => {
              _this25.switchPreset(parseInt($select.value));
            });
            $header = CE("div", {
              class: "bx-dialog-preset-tools",
              _nearby: {
                orientation: "horizontal",
                focus: $select
              }
            }, $select, _this25.$btnRename = createButton({
              title: t("rename"),
              icon: BxIcon.CURSOR_TEXT,
              style: 64,
              onClick: function () {
                var _onClick = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36() {
                  var preset, newName;
                  return _regenerator().w(function (_context36) {
                    while (1) switch (_context36.n) {
                      case 0:
                        preset = _this25.allPresets.data[_this25.currentPresetId], newName = _this25.promptNewName(t("rename"), preset.name);
                        if (newName) {
                          _context36.n = 1;
                          break;
                        }
                        return _context36.a(2);
                      case 1:
                        preset.name = newName;
                        _context36.n = 2;
                        return _this25.presetsDb.updatePreset(preset);
                      case 2:
                        _context36.n = 3;
                        return _this25.refresh();
                      case 3:
                        return _context36.a(2);
                    }
                  }, _callee36);
                }));
                function onClick() {
                  return _onClick.apply(this, arguments);
                }
                return onClick;
              }()
            }), _this25.$btnDelete = createButton({
              icon: BxIcon.TRASH,
              title: t("delete"),
              style: 4 | 64,
              onClick: function () {
                var _onClick2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(e) {
                  return _regenerator().w(function (_context37) {
                    while (1) switch (_context37.n) {
                      case 0:
                        if (confirm(t("confirm-delete-preset"))) {
                          _context37.n = 1;
                          break;
                        }
                        return _context37.a(2);
                      case 1:
                        _context37.n = 2;
                        return _this25.presetsDb.deletePreset(_this25.currentPresetId);
                      case 2:
                        delete _this25.allPresets.data[_this25.currentPresetId];
                        _this25.currentPresetId = parseInt(Object.keys(_this25.allPresets.data)[0]);
                        _context37.n = 3;
                        return _this25.refresh();
                      case 3:
                        return _context37.a(2);
                    }
                  }, _callee37);
                }));
                function onClick(_x4) {
                  return _onClick2.apply(this, arguments);
                }
                return onClick;
              }()
            }), createButton({
              icon: BxIcon.NEW,
              title: t("new"),
              style: 64 | 1,
              onClick: function () {
                var _onClick3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee38(e) {
                  var newName, newId;
                  return _regenerator().w(function (_context38) {
                    while (1) switch (_context38.n) {
                      case 0:
                        newName = _this25.promptNewName(t("new"));
                        if (newName) {
                          _context38.n = 1;
                          break;
                        }
                        return _context38.a(2);
                      case 1:
                        _context38.n = 2;
                        return _this25.presetsDb.newPreset(newName, _this25.presetsDb.BLANK_PRESET_DATA);
                      case 2:
                        newId = _context38.v;
                        _this25.currentPresetId = newId;
                        _context38.n = 3;
                        return _this25.refresh();
                      case 3:
                        return _context38.a(2);
                    }
                  }, _callee38);
                }));
                function onClick(_x5) {
                  return _onClick3.apply(this, arguments);
                }
                return onClick;
              }()
            }), createButton({
              icon: BxIcon.COPY,
              title: t("copy"),
              style: 64 | 1,
              onClick: function () {
                var _onClick4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee39(e) {
                  var preset, newName, newId;
                  return _regenerator().w(function (_context39) {
                    while (1) switch (_context39.n) {
                      case 0:
                        preset = _this25.allPresets.data[_this25.currentPresetId], newName = _this25.promptNewName(t("copy"), `${preset.name} (2)`);
                        if (newName) {
                          _context39.n = 1;
                          break;
                        }
                        return _context39.a(2);
                      case 1:
                        _context39.n = 2;
                        return _this25.presetsDb.newPreset(newName, preset.data);
                      case 2:
                        newId = _context39.v;
                        _this25.currentPresetId = newId;
                        _context39.n = 3;
                        return _this25.refresh();
                      case 3:
                        return _context39.a(2);
                    }
                  }, _callee39);
                }));
                function onClick(_x6) {
                  return _onClick4.apply(this, arguments);
                }
                return onClick;
              }()
            }));
            _this25.$header = $header, _this25.$container = CE("div", {
              class: "bx-centered-dialog"
            }, CE("div", {
              class: "bx-dialog-title"
            }, CE("p", !1, _this25.title), createButton({
              icon: BxIcon.CLOSE,
              style: 64 | 2048 | 8,
              onClick: e => _this25.hide()
            })), CE("div", !1, $header, _this25.$defaultNote = CE("div", {
              class: "bx-default-preset-note bx-gone"
            }, t("default-preset-note"))), CE("div", {
              class: "bx-dialog-content"
            }, _this25.$content));
          case 1:
            return _context40.a(2);
        }
      }, _callee40);
    }))();
  }
  refresh() {
    var _this26 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee41() {
      return _regenerator().w(function (_context41) {
        while (1) switch (_context41.n) {
          case 0:
            _context41.n = 1;
            return _this26.renderPresetsList();
          case 1:
            _this26.$presets.value = _this26.currentPresetId.toString();
            BxEvent.dispatch(_this26.$presets, "input", {
              manualTrigger: !0
            });
          case 2:
            return _context41.a(2);
        }
      }, _callee41);
    }))();
  }
  onBeforeMount() {
    var _arguments1 = arguments,
      _this27 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee42() {
      var configs, valid;
      return _regenerator().w(function (_context42) {
        while (1) switch (_context42.n) {
          case 0:
            configs = _arguments1.length > 0 && _arguments1[0] !== undefined ? _arguments1[0] : {};
            _context42.n = 1;
            return _this27.renderPresetsList();
          case 1:
            valid = !1;
            if (typeof (configs === null || configs === void 0 ? void 0 : configs.id) === "number") {
              if (configs.id in _this27.allPresets.data) _this27.currentPresetId = configs.id, _this27.activatedPresetId = configs.id, valid = !0;
            }
            if (!valid) _this27.currentPresetId = _this27.allPresets.default[0], _this27.activatedPresetId = null;
            _this27.refresh();
          case 2:
            return _context42.a(2);
        }
      }, _callee42);
    }))();
  }
  getDialog() {
    return this;
  }
  getContent() {
    if (!this.$container) this.renderDialog();
    return this.$container;
  }
  focusIfNeeded() {
    this.dialogManager.focus(this.$header);
  }
}
var SHORTCUT_ACTIONS = _objectSpread(_objectSpread(_objectSpread({
  [t("better-xcloud")]: {
    "bx.settings.show": [t("settings"), t("show")]
  }
}, STATES.browser.capabilities.mkb ? {
  [t("mouse-and-keyboard")]: {
    "mkb.toggle": [t("toggle")]
  }
} : {}), {}, {
  [t("controller")]: {
    "controller.xbox.press": [t("button-xbox"), t("press")]
  }
}, AppInterface ? {
  [t("device")]: {
    "device.sound.toggle": [t("sound"), t("toggle")],
    "device.volume.inc": [t("volume"), t("increase")],
    "device.volume.dec": [t("volume"), t("decrease")],
    "device.brightness.inc": [t("brightness"), t("increase")],
    "device.brightness.dec": [t("brightness"), t("decrease")]
  }
} : {}), {}, {
  [t("stream")]: _objectSpread(_objectSpread({
    "stream.screenshot.capture": [t("take-screenshot")],
    "stream.video.toggle": [t("video"), t("toggle")],
    "stream.sound.toggle": [t("sound"), t("toggle")]
  }, getGlobalPref("audio.volume.booster.enabled") ? {
    "stream.volume.inc": [t("volume"), t("increase")],
    "stream.volume.dec": [t("volume"), t("decrease")]
  } : {}), {}, {
    "stream.menu.show": [t("menu"), t("show")],
    "stream.stats.toggle": [t("stats"), t("show-hide")],
    "stream.microphone.toggle": [t("microphone"), t("toggle")]
  }),
  [t("other")]: {
    "ta.open": [t("true-achievements"), t("show")]
  }
});
class ControllerShortcutsManagerDialog extends BaseProfileManagerDialog {
  constructor(title) {
    super(title, ControllerShortcutsTable.getInstance());
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "selectActions", {});
    _defineProperty(this, "BUTTONS_ORDER", [3, 0, 2, 1, 12, 13, 14, 15, 8, 9, 4, 5, 6, 7, 10, 11]);
    var $baseSelect = CE("select", {
      class: "bx-full-width",
      autocomplete: "off"
    }, CE("option", {
      value: ""
    }, "---"));
    for (var groupLabel in SHORTCUT_ACTIONS) {
      var items = SHORTCUT_ACTIONS[groupLabel];
      if (!items) continue;
      var $optGroup = CE("optgroup", {
        label: groupLabel
      });
      for (var action in items) {
        var crumbs = items[action];
        if (!crumbs) continue;
        var label = crumbs.join(" â¯ "),
          $option = CE("option", {
            value: action
          }, label);
        $optGroup.appendChild($option);
      }
      $baseSelect.appendChild($optGroup);
    }
    var $content = CE("div", {
        class: "bx-controller-shortcuts-manager-container"
      }),
      onActionChanged = e => {
        if (!e.ignoreOnChange) this.updatePreset();
      },
      fragment = document.createDocumentFragment();
    fragment.appendChild(CE("p", {
      class: "bx-shortcut-note"
    }, CE("span", {
      class: "bx-prompt"
    }, "î€"), ": " + t("controller-shortcuts-xbox-note")));
    var _iterator13 = _createForOfIteratorHelper(this.BUTTONS_ORDER),
      _step13;
    try {
      for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
        var button = _step13.value;
        var prompt2 = GamepadKeyName[button][1],
          $row = CE("div", {
            class: "bx-shortcut-row",
            _nearby: {
              orientation: "horizontal"
            }
          }),
          $label = CE("label", {
            class: "bx-prompt"
          }, `${"î€"}${prompt2}`),
          $select = BxSelectElement.create($baseSelect.cloneNode(!0));
        $select.dataset.button = button.toString(), $select.addEventListener("input", onActionChanged), this.selectActions[button] = $select, setNearby($row, {
          focus: $select
        }), $row.append($label, $select), fragment.appendChild($row);
      }
    } catch (err) {
      _iterator13.e(err);
    } finally {
      _iterator13.f();
    }
    $content.appendChild(fragment), this.$content = $content;
  }
  switchPreset(id) {
    var preset = this.allPresets.data[id];
    if (!preset) {
      this.currentPresetId = 0;
      return;
    }
    this.currentPresetId = id;
    var isDefaultPreset = id <= 0,
      actions = preset.data,
      button;
    for (button in this.selectActions) {
      var $select = this.selectActions[button];
      $select.value = actions.mapping[button] || "", $select.disabled = isDefaultPreset, BxEvent.dispatch($select, "input", {
        ignoreOnChange: !0,
        manualTrigger: !0
      });
    }
    super.updateButtonStates();
  }
  updatePreset() {
    var newData = deepClone(this.presetsDb.BLANK_PRESET_DATA),
      button;
    for (button in this.selectActions) {
      var action = this.selectActions[button].value;
      if (!action) continue;
      newData.mapping[button] = action;
    }
    var preset = this.allPresets.data[this.currentPresetId];
    preset.data = newData, this.presetsDb.updatePreset(preset);
  }
  onBeforeUnmount() {
    StreamSettings.refreshControllerSettings(), super.onBeforeUnmount();
  }
}
_ControllerShortcutsManagerDialog = ControllerShortcutsManagerDialog;
_defineProperty(ControllerShortcutsManagerDialog, "instance", void 0);
_defineProperty(ControllerShortcutsManagerDialog, "getInstance", () => {
  var _ControllerShortcutsM;
  return (_ControllerShortcutsM = _ControllerShortcutsManagerDialog.instance) !== null && _ControllerShortcutsM !== void 0 ? _ControllerShortcutsM : _ControllerShortcutsManagerDialog.instance = new _ControllerShortcutsManagerDialog(t("controller-shortcuts"));
});
class BxDualNumberStepper extends HTMLInputElement {
  constructor() {
    super(...arguments);
    _defineProperty(this, "controlValues", void 0);
    _defineProperty(this, "controlMin", void 0);
    _defineProperty(this, "controlMinDiff", void 0);
    _defineProperty(this, "controlMax", void 0);
    _defineProperty(this, "steps", void 0);
    _defineProperty(this, "options", void 0);
    _defineProperty(this, "onChange", void 0);
    _defineProperty(this, "$text", void 0);
    _defineProperty(this, "$rangeFrom", void 0);
    _defineProperty(this, "$rangeTo", void 0);
    _defineProperty(this, "$activeRange", void 0);
    _defineProperty(this, "onRangeInput", void 0);
    _defineProperty(this, "setValue", void 0);
    _defineProperty(this, "getValue", void 0);
    _defineProperty(this, "normalizeValue", void 0);
  }
  static create(key, values, options, onChange) {
    options.suffix = options.suffix || "", options.disabled = !!options.disabled;
    var $text,
      $rangeFrom,
      $rangeTo,
      self = CE("div", {
        class: "bx-dual-number-stepper",
        id: `bx_setting_${escapeCssSelector(key)}`
      }, $text = CE("span"));
    if (self.$text = $text, self.onChange = onChange, self.onRangeInput = BxDualNumberStepper.onRangeInput.bind(self), self.controlMin = options.min, self.controlMax = options.max, self.controlMinDiff = options.minDiff, self.options = options, self.steps = Math.max(options.steps || 1, 1), options.disabled) return self.disabled = !0, self;
    return $rangeFrom = CE("input", {
      type: "range",
      min: self.controlMin,
      max: self.controlMax,
      step: self.steps,
      tabindex: 0
    }), $rangeTo = $rangeFrom.cloneNode(), self.$rangeFrom = $rangeFrom, self.$rangeTo = $rangeTo, self.$activeRange = $rangeFrom, self.getValue = BxDualNumberStepper.getValues.bind(self), self.setValue = BxDualNumberStepper.setValues.bind(self), $rangeFrom.addEventListener("input", self.onRangeInput), $rangeTo.addEventListener("input", self.onRangeInput), self.addEventListener("input", self.onRangeInput), self.append(CE("div", !1, $rangeFrom, $rangeTo)), BxDualNumberStepper.setValues.call(self, values), self.addEventListener("contextmenu", BxDualNumberStepper.onContextMenu), setNearby(self, {
      focus: $rangeFrom,
      orientation: "vertical"
    }), Object.defineProperty(self, "value", {
      get() {
        return self.controlValues;
      },
      set(value) {
        var from, to;
        if (typeof value === "string") {
          var tmp = value.split(",");
          from = parseInt(tmp[0]), to = parseInt(tmp[1]);
        } else if (Array.isArray(value)) {
          var _value = _slicedToArray(value, 2);
          from = _value[0];
          to = _value[1];
        }
        if (typeof from !== "undefined" && typeof to !== "undefined") BxDualNumberStepper.setValues.call(self, [from, to]);
      }
    }), self;
  }
  static setValues(values) {
    var from, to;
    if (values) {
      var _BxDualNumberStepper$ = BxDualNumberStepper.normalizeValues.call(this, values);
      var _BxDualNumberStepper$2 = _slicedToArray(_BxDualNumberStepper$, 2);
      from = _BxDualNumberStepper$2[0];
      to = _BxDualNumberStepper$2[1];
    } else from = this.controlMin, to = this.controlMax, values = [from, to];
    this.controlValues = [from, to], this.$text.textContent = BxDualNumberStepper.updateTextValue.call(this), this.$rangeFrom.value = from.toString(), this.$rangeTo.value = to.toString();
    var ratio = 100 / (this.controlMax - this.controlMin);
    this.style.setProperty("--from", ratio * (from - this.controlMin) + "%"), this.style.setProperty("--to", ratio * (to - this.controlMin) + "%");
  }
  static getValues() {
    return this.controlValues || [this.controlMin, this.controlMax];
  }
  static normalizeValues(values) {
    var _values2 = _slicedToArray(values, 2),
      from = _values2[0],
      to = _values2[1];
    if (this.$activeRange === this.$rangeFrom) to = Math.min(this.controlMax, to), from = Math.min(from, to), from = Math.min(to - this.controlMinDiff, from);else from = Math.max(this.controlMin, from), to = Math.max(from, to), to = Math.max(this.controlMinDiff + from, to);
    return to = Math.min(this.controlMax, to), from = Math.min(from, to), [from, to];
  }
  static onRangeInput(e) {
    this.$activeRange = e.target;
    var values = BxDualNumberStepper.normalizeValues.call(this, [parseInt(this.$rangeFrom.value), parseInt(this.$rangeTo.value)]);
    if (BxDualNumberStepper.setValues.call(this, values), !e.ignoreOnChange && this.onChange) this.onChange(e, values);
  }
  static onContextMenu(e) {
    e.preventDefault();
  }
  static updateTextValue() {
    var values = this.controlValues,
      textContent = null;
    if (this.options.customTextValue) textContent = this.options.customTextValue(values, this.controlMin, this.controlMax);
    if (textContent === null) {
      var _values3 = _slicedToArray(values, 2),
        from = _values3[0],
        to = _values3[1];
      if (from === this.controlMin && to === this.controlMax) textContent = t("default");else {
        var pad = to.toString().length;
        textContent = `${from.toString().padStart(pad)} - ${to.toString().padEnd(pad)}${this.options.suffix}`;
      }
    }
    return textContent;
  }
}
class ControllerCustomizationsManagerDialog extends BaseProfileManagerDialog {
  constructor(title) {
    super(title, ControllerCustomizationsTable.getInstance());
    _defineProperty(this, "$vibrationIntensity", void 0);
    _defineProperty(this, "$leftTriggerRange", void 0);
    _defineProperty(this, "$rightTriggerRange", void 0);
    _defineProperty(this, "$leftStickDeadzone", void 0);
    _defineProperty(this, "$rightStickDeadzone", void 0);
    _defineProperty(this, "$btnDetect", void 0);
    _defineProperty(this, "selectsMap", {});
    _defineProperty(this, "selectsOrder", []);
    _defineProperty(this, "isDetectingButton", !1);
    _defineProperty(this, "detectIntervalId", null);
    this.render();
  }
  render() {
    var isControllerFriendly = getGlobalPref("ui.controllerFriendly"),
      $rows = CE("div", {
        class: "bx-buttons-grid"
      }),
      $baseSelect = CE("select", {
        class: "bx-full-width"
      }, CE("option", {
        value: ""
      }, "---"), CE("option", {
        value: "false",
        _dataset: {
          label: "ðŸš«"
        }
      }, isControllerFriendly ? "ðŸš«" : t("off"))),
      $baseButtonSelect = $baseSelect.cloneNode(!0),
      $baseStickSelect = $baseSelect.cloneNode(!0),
      onButtonChanged = e => {
        if (!e.ignoreOnChange) this.updatePreset();
      },
      boundUpdatePreset = this.updatePreset.bind(this);
    var _iterator14 = _createForOfIteratorHelper(ControllerCustomizationsManagerDialog.BUTTONS_ORDER),
      _step14;
    try {
      for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
        var gamepadKey = _step14.value;
        if (gamepadKey === 17) continue;
        var name = GamepadKeyName[gamepadKey][isControllerFriendly ? 1 : 0];
        (gamepadKey === 104 || gamepadKey === 204 ? $baseStickSelect : $baseButtonSelect).appendChild(CE("option", {
          value: gamepadKey,
          _dataset: {
            label: GamepadKeyName[gamepadKey][1]
          }
        }, name));
      }
    } catch (err) {
      _iterator14.e(err);
    } finally {
      _iterator14.f();
    }
    var _iterator15 = _createForOfIteratorHelper(ControllerCustomizationsManagerDialog.BUTTONS_ORDER),
      _step15;
    try {
      for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
        var _$clonedSelect$queryS;
        var _gamepadKey = _step15.value;
        var _GamepadKeyName$_game = _slicedToArray(GamepadKeyName[_gamepadKey], 2),
          buttonName = _GamepadKeyName$_game[0],
          buttonPrompt = _GamepadKeyName$_game[1],
          $clonedSelect = (_gamepadKey === 104 || _gamepadKey === 204 ? $baseStickSelect : $baseButtonSelect).cloneNode(!0);
        (_$clonedSelect$queryS = $clonedSelect.querySelector(`option[value="${_gamepadKey}"]`)) === null || _$clonedSelect$queryS === void 0 || _$clonedSelect$queryS.remove();
        var _$select = BxSelectElement.create($clonedSelect);
        _$select.dataset.index = _gamepadKey.toString(), _$select.addEventListener("input", onButtonChanged), this.selectsMap[_gamepadKey] = _$select, this.selectsOrder.push(_gamepadKey);
        var $row = CE("div", {
          class: "bx-controller-key-row",
          _nearby: {
            orientation: "horizontal"
          }
        }, CE("label", {
          title: buttonName
        }, buttonPrompt), _$select);
        $rows.append($row);
      }
    } catch (err) {
      _iterator15.e(err);
    } finally {
      _iterator15.f();
    }
    if (getGlobalPref("ui.controllerFriendly")) for (var i = 0; i < this.selectsOrder.length; i++) {
      var $select = this.selectsMap[this.selectsOrder[i]],
        directions = {
          1: i - 2,
          3: i + 2,
          4: i - 1,
          2: i + 1
        };
      for (var dir in directions) {
        var idx = directions[dir];
        if (typeof this.selectsOrder[idx] === "undefined") continue;
        var $targetSelect = this.selectsMap[this.selectsOrder[idx]];
        setNearby($select, {
          [dir]: $targetSelect
        });
      }
    }
    var blankSettings = this.presetsDb.BLANK_PRESET_DATA.settings,
      params = {
        min: 0,
        minDiff: 1,
        max: 100,
        steps: 1
      };
    this.$content = CE("div", {
      class: "bx-controller-customizations-container"
    }, this.$btnDetect = createButton({
      label: t("detect-controller-button"),
      classes: ["bx-btn-detect"],
      style: 4096 | 64 | 128,
      onClick: () => {
        this.startDetectingButton();
      }
    }), $rows, createSettingRow(t("vibration-intensity"), this.$vibrationIntensity = BxNumberStepper.create("controller_vibration_intensity", 50, 0, 100, {
      steps: 10,
      suffix: "%",
      exactTicks: 20,
      customTextValue: value => {
        return value = parseInt(value), value === 0 ? t("off") : value + "%";
      }
    }, boundUpdatePreset)), createSettingRow(t("left-trigger-range"), this.$leftTriggerRange = BxDualNumberStepper.create("left-trigger-range", blankSettings.leftTriggerRange, params, boundUpdatePreset)), createSettingRow(t("right-trigger-range"), this.$rightTriggerRange = BxDualNumberStepper.create("right-trigger-range", blankSettings.rightTriggerRange, params, boundUpdatePreset)), createSettingRow(t("left-stick-deadzone"), this.$leftStickDeadzone = BxDualNumberStepper.create("left-stick-deadzone", blankSettings.leftStickDeadzone, params, boundUpdatePreset)), createSettingRow(t("right-stick-deadzone"), this.$rightStickDeadzone = BxDualNumberStepper.create("right-stick-deadzone", blankSettings.rightStickDeadzone, params, boundUpdatePreset)));
  }
  startDetectingButton() {
    this.isDetectingButton = !0;
    var $btnDetect = this.$btnDetect;
    $btnDetect.classList.add("bx-monospaced", "bx-blink-me"), $btnDetect.disabled = !0;
    var count = 4;
    $btnDetect.textContent = `[${count}] ${t("press-any-button")}`, this.detectIntervalId = window.setInterval(() => {
      if (count -= 1, count === 0) {
        this.stopDetectingButton(), $btnDetect.focus();
        return;
      }
      $btnDetect.textContent = `[${count}] ${t("press-any-button")}`;
    }, 1000);
  }
  stopDetectingButton() {
    var $btnDetect = this.$btnDetect;
    $btnDetect.classList.remove("bx-monospaced", "bx-blink-me"), $btnDetect.textContent = t("detect-controller-button"), $btnDetect.disabled = !1, this.isDetectingButton = !1, this.detectIntervalId && window.clearInterval(this.detectIntervalId), this.detectIntervalId = null;
  }
  onBeforeMount() {
    var _arguments10 = arguments,
      _superprop_getOnBeforeMount = () => super.onBeforeMount,
      _this28 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee43() {
      return _regenerator().w(function (_context43) {
        while (1) switch (_context43.n) {
          case 0:
            _this28.stopDetectingButton(), _superprop_getOnBeforeMount().call(_this28, ..._arguments10);
          case 1:
            return _context43.a(2);
        }
      }, _callee43);
    }))();
  }
  onBeforeUnmount() {
    this.stopDetectingButton(), StreamSettings.refreshControllerSettings(), super.onBeforeUnmount();
  }
  handleGamepad(button) {
    if (!this.isDetectingButton) return super.handleGamepad(button);
    if (button in ControllerCustomizationsManagerDialog.BUTTONS_ORDER) {
      this.stopDetectingButton();
      var $select = this.selectsMap[button],
        $label = $select.previousElementSibling;
      if ($label.addEventListener("animationend", () => {
        $label.classList.remove("bx-horizontal-shaking");
      }, {
        once: !0
      }), $label.classList.add("bx-horizontal-shaking"), getGlobalPref("ui.controllerFriendly")) this.dialogManager.focus($select);
    }
    return !0;
  }
  switchPreset(id) {
    var preset = this.allPresets.data[id];
    if (!preset) {
      this.currentPresetId = 0;
      return;
    }
    var $btnDetect = this.$btnDetect,
      $vibrationIntensity = this.$vibrationIntensity,
      $leftStickDeadzone = this.$leftStickDeadzone,
      $rightStickDeadzone = this.$rightStickDeadzone,
      $leftTriggerRange = this.$leftTriggerRange,
      $rightTriggerRange = this.$rightTriggerRange,
      selectsMap = this.selectsMap,
      presetData = preset.data;
    this.currentPresetId = id;
    var isDefaultPreset = id <= 0;
    this.updateButtonStates(), $btnDetect.classList.toggle("bx-gone", isDefaultPreset);
    var buttonIndex;
    for (buttonIndex in selectsMap) {
      buttonIndex = buttonIndex;
      var $select = selectsMap[buttonIndex];
      if (!$select) continue;
      var mappedButton = presetData.mapping[buttonIndex];
      $select.value = typeof mappedButton === "undefined" ? "" : mappedButton.toString(), $select.disabled = isDefaultPreset, BxEvent.dispatch($select, "input", {
        ignoreOnChange: !0,
        manualTrigger: !0
      });
    }
    presetData.settings = Object.assign({}, this.presetsDb.BLANK_PRESET_DATA.settings, presetData.settings), $vibrationIntensity.value = presetData.settings.vibrationIntensity.toString(), $vibrationIntensity.dataset.disabled = isDefaultPreset.toString(), $leftStickDeadzone.dataset.disabled = $rightStickDeadzone.dataset.disabled = $leftTriggerRange.dataset.disabled = $rightTriggerRange.dataset.disabled = isDefaultPreset.toString(), $leftStickDeadzone.setValue(presetData.settings.leftStickDeadzone), $rightStickDeadzone.setValue(presetData.settings.rightStickDeadzone), $leftTriggerRange.setValue(presetData.settings.leftTriggerRange), $rightTriggerRange.setValue(presetData.settings.rightTriggerRange);
  }
  updatePreset() {
    var newData = deepClone(this.presetsDb.BLANK_PRESET_DATA),
      gamepadKey;
    for (gamepadKey in this.selectsMap) {
      var value = this.selectsMap[gamepadKey].value;
      if (!value) continue;
      var mapTo = value === "false" ? !1 : parseInt(value);
      newData.mapping[gamepadKey] = mapTo;
    }
    Object.assign(newData.settings, {
      vibrationIntensity: parseInt(this.$vibrationIntensity.value),
      leftStickDeadzone: this.$leftStickDeadzone.getValue(),
      rightStickDeadzone: this.$rightStickDeadzone.getValue(),
      leftTriggerRange: this.$leftTriggerRange.getValue(),
      rightTriggerRange: this.$rightTriggerRange.getValue()
    });
    var preset = this.allPresets.data[this.currentPresetId];
    preset.data = newData, this.presetsDb.updatePreset(preset);
  }
  renderSummary(presetId) {
    var _this29 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee44() {
      var preset, presetData, $content, showNote, _iterator16, _step16, gamepadKey, mappedKey, key, value, fragment, $note, _t14, _t15, _t16;
      return _regenerator().w(function (_context44) {
        while (1) switch (_context44.p = _context44.n) {
          case 0:
            _context44.n = 1;
            return _this29.presetsDb.getPreset(presetId);
          case 1:
            preset = _context44.v;
            if (preset) {
              _context44.n = 2;
              break;
            }
            return _context44.a(2, null);
          case 2:
            presetData = preset.data, showNote = !1;
            if (!(Object.keys(presetData.mapping).length > 0)) {
              _context44.n = 11;
              break;
            }
            $content = CE("div", {
              class: "bx-controller-customization-summary"
            });
            _iterator16 = _createForOfIteratorHelper(ControllerCustomizationsManagerDialog.BUTTONS_ORDER);
            _context44.p = 3;
            _iterator16.s();
          case 4:
            if ((_step16 = _iterator16.n()).done) {
              _context44.n = 7;
              break;
            }
            gamepadKey = _step16.value;
            if (gamepadKey in presetData.mapping) {
              _context44.n = 5;
              break;
            }
            return _context44.a(3, 6);
          case 5:
            mappedKey = presetData.mapping[gamepadKey];
            $content.append(CE("span", {
              class: "bx-prompt"
            }, getGamepadPrompt(gamepadKey) + " > " + (mappedKey === !1 ? "ðŸš«" : getGamepadPrompt(mappedKey))));
          case 6:
            _context44.n = 4;
            break;
          case 7:
            _context44.n = 9;
            break;
          case 8:
            _context44.p = 8;
            _t14 = _context44.v;
            _iterator16.e(_t14);
          case 9:
            _context44.p = 9;
            _iterator16.f();
            return _context44.f(9);
          case 10:
            showNote = !0;
          case 11:
            _t15 = _regeneratorKeys(presetData.settings);
          case 12:
            if ((_t16 = _t15()).done) {
              _context44.n = 15;
              break;
            }
            key = _t16.value;
            if (!(key === "vibrationIntensity")) {
              _context44.n = 13;
              break;
            }
            return _context44.a(3, 12);
          case 13:
            value = presetData.settings[key];
            if (!(Array.isArray(value) && (value[0] !== 0 || value[1] !== 100))) {
              _context44.n = 14;
              break;
            }
            showNote = !0;
            return _context44.a(3, 15);
          case 14:
            _context44.n = 12;
            break;
          case 15:
            fragment = document.createDocumentFragment();
            if (showNote) {
              $note = CE("div", {
                class: "bx-settings-dialog-note"
              }, "â“˜ " + t("controller-customization-input-latency-note"));
              fragment.appendChild($note);
            }
            if ($content) fragment.appendChild($content);
            return _context44.a(2, fragment.childElementCount ? fragment : null);
        }
      }, _callee44, null, [[3, 8, 9, 10]]);
    }))();
  }
}
_ControllerCustomizationsManagerDialog = ControllerCustomizationsManagerDialog;
_defineProperty(ControllerCustomizationsManagerDialog, "instance", void 0);
_defineProperty(ControllerCustomizationsManagerDialog, "getInstance", () => {
  var _ControllerCustomizat2;
  return (_ControllerCustomizat2 = _ControllerCustomizationsManagerDialog.instance) !== null && _ControllerCustomizat2 !== void 0 ? _ControllerCustomizat2 : _ControllerCustomizationsManagerDialog.instance = new _ControllerCustomizationsManagerDialog(t("controller-customization"));
});
_defineProperty(ControllerCustomizationsManagerDialog, "BUTTONS_ORDER", [0, 1, 2, 3, 12, 15, 13, 14, 4, 5, 6, 7, 10, 11, 104, 204, 8, 9, 17]);
class ControllerExtraSettings extends HTMLElement {
  constructor() {
    super(...arguments);
    _defineProperty(this, "currentControllerId", void 0);
    _defineProperty(this, "controllerIds", void 0);
    _defineProperty(this, "$selectControllers", void 0);
    _defineProperty(this, "$selectShortcuts", void 0);
    _defineProperty(this, "$selectCustomization", void 0);
    _defineProperty(this, "$summaryCustomization", void 0);
    _defineProperty(this, "updateLayout", void 0);
    _defineProperty(this, "switchController", void 0);
    _defineProperty(this, "getCurrentControllerId", void 0);
    _defineProperty(this, "saveSettings", void 0);
    _defineProperty(this, "updateCustomizationSummary", void 0);
    _defineProperty(this, "setValue", void 0);
  }
  static renderSettings() {
    var $container = CE("label", {
      class: "bx-settings-row bx-controller-extra-settings"
    });
    $container.prefKey = "controller.settings", $container.addEventListener("contextmenu", this.boundOnContextMenu), this.settingsManager.setElement("controller.settings", $container), $container.updateLayout = ControllerExtraSettings.updateLayout.bind($container), $container.switchController = ControllerExtraSettings.switchController.bind($container), $container.getCurrentControllerId = ControllerExtraSettings.getCurrentControllerId.bind($container), $container.saveSettings = ControllerExtraSettings.saveSettings.bind($container), $container.setValue = ControllerExtraSettings.setValue.bind($container);
    var $selectControllers = BxSelectElement.create(CE("select", {
        class: "bx-full-width",
        autocomplete: "off",
        _on: {
          input: e => {
            $container.switchController($selectControllers.value);
          }
        }
      })),
      $selectShortcuts = BxSelectElement.create(CE("select", {
        autocomplete: "off",
        _on: {
          input: $container.saveSettings
        }
      })),
      $selectCustomization = BxSelectElement.create(CE("select", {
        autocomplete: "off",
        _on: {
          input: function () {
            var _input = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee45() {
              return _regenerator().w(function (_context45) {
                while (1) switch (_context45.n) {
                  case 0:
                    ControllerExtraSettings.updateCustomizationSummary.call($container), $container.saveSettings();
                  case 1:
                    return _context45.a(2);
                }
              }, _callee45);
            }));
            function input() {
              return _input.apply(this, arguments);
            }
            return input;
          }()
        }
      })),
      $rowCustomization = createSettingRow(t("in-game-controller-customization"), CE("div", {
        class: "bx-preset-row",
        _nearby: {
          orientation: "horizontal"
        }
      }, $selectCustomization, createButton({
        title: t("manage"),
        icon: BxIcon.MANAGE,
        style: 64 | 1 | 512,
        onClick: () => ControllerCustomizationsManagerDialog.getInstance().show({
          id: $container.$selectCustomization.value ? parseInt($container.$selectCustomization.value) : null
        })
      })), {
        multiLines: !0
      });
    return $rowCustomization.appendChild($container.$summaryCustomization = CE("div")), $container.append(CE("span", !1, t("no-controllers-connected")), CE("div", {
      class: "bx-controller-extra-wrapper"
    }, $selectControllers, CE("div", {
      class: "bx-sub-content-box"
    }, createSettingRow(t("in-game-controller-shortcuts"), CE("div", {
      class: "bx-preset-row",
      _nearby: {
        orientation: "horizontal"
      }
    }, $selectShortcuts, createButton({
      title: t("manage"),
      icon: BxIcon.MANAGE,
      style: 64 | 1 | 512,
      onClick: () => ControllerShortcutsManagerDialog.getInstance().show({
        id: parseInt($container.$selectShortcuts.value)
      })
    })), {
      multiLines: !0
    }), $rowCustomization))), $container.$selectControllers = $selectControllers, $container.$selectShortcuts = $selectShortcuts, $container.$selectCustomization = $selectCustomization, $container.updateLayout(), window.addEventListener("gamepadconnected", $container.updateLayout), window.addEventListener("gamepaddisconnected", $container.updateLayout), this.onMountedCallbacks.push(() => {
      $container.updateLayout();
    }), $container;
  }
  static updateCustomizationSummary() {
    var _this30 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee46() {
      var presetId, $summaryContent;
      return _regenerator().w(function (_context46) {
        while (1) switch (_context46.n) {
          case 0:
            presetId = parseInt(_this30.$selectCustomization.value);
            _context46.n = 1;
            return ControllerCustomizationsManagerDialog.getInstance().renderSummary(presetId);
          case 1:
            $summaryContent = _context46.v;
            if (removeChildElements(_this30.$summaryCustomization), $summaryContent) _this30.$summaryCustomization.appendChild($summaryContent);
          case 2:
            return _context46.a(2);
        }
      }, _callee46);
    }))();
  }
  static updateLayout() {
    var _this31 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee47() {
      var $fragment, _iterator17, _step17, name, $option, allShortcutPresets, allCustomizationPresets, _iterator18, _step18, _name2, _$option2;
      return _regenerator().w(function (_context47) {
        while (1) switch (_context47.n) {
          case 0:
            if (!(_this31.controllerIds = getUniqueGamepadNames(), _this31.dataset.hasGamepad = (_this31.controllerIds.length > 0).toString(), _this31.controllerIds.length === 0)) {
              _context47.n = 1;
              break;
            }
            return _context47.a(2);
          case 1:
            $fragment = document.createDocumentFragment();
            removeChildElements(_this31.$selectControllers);
            _iterator17 = _createForOfIteratorHelper(_this31.controllerIds);
            try {
              for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
                name = _step17.value;
                $option = CE("option", {
                  value: name
                }, simplifyGamepadName(name));
                $fragment.appendChild($option);
              }
            } catch (err) {
              _iterator17.e(err);
            } finally {
              _iterator17.f();
            }
            _this31.$selectControllers.appendChild($fragment);
            _context47.n = 2;
            return ControllerShortcutsTable.getInstance().getPresets();
          case 2:
            allShortcutPresets = _context47.v;
            renderPresetsList(_this31.$selectShortcuts, allShortcutPresets, null, {
              addOffValue: !0
            });
            _context47.n = 3;
            return ControllerCustomizationsTable.getInstance().getPresets();
          case 3:
            allCustomizationPresets = _context47.v;
            renderPresetsList(_this31.$selectCustomization, allCustomizationPresets, null, {
              addOffValue: !0
            });
            _iterator18 = _createForOfIteratorHelper(_this31.controllerIds);
            try {
              for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
                _name2 = _step18.value;
                _$option2 = CE("option", {
                  value: _name2
                }, _name2);
                $fragment.appendChild(_$option2);
              }
            } catch (err) {
              _iterator18.e(err);
            } finally {
              _iterator18.f();
            }
            BxEvent.dispatch(_this31.$selectControllers, "input"), calculateSelectBoxes(_this31);
          case 4:
            return _context47.a(2);
        }
      }, _callee47);
    }))();
  }
  static switchController(id) {
    var _this32 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee48() {
      var controllerSetting;
      return _regenerator().w(function (_context48) {
        while (1) switch (_context48.n) {
          case 0:
            if (!(_this32.currentControllerId = id, !_this32.getCurrentControllerId())) {
              _context48.n = 1;
              break;
            }
            return _context48.a(2);
          case 1:
            controllerSetting = STORAGE.Stream.getControllerSetting(_this32.currentControllerId);
            ControllerExtraSettings.updateElements.call(_this32, controllerSetting);
          case 2:
            return _context48.a(2);
        }
      }, _callee48);
    }))();
  }
  static getCurrentControllerId() {
    if (this.currentControllerId) {
      if (this.controllerIds.includes(this.currentControllerId)) return this.currentControllerId;
      this.currentControllerId = "";
    }
    if (!this.currentControllerId) this.currentControllerId = this.controllerIds[0];
    if (this.currentControllerId) return this.currentControllerId;
    return null;
  }
  static saveSettings() {
    var _this33 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee49() {
      var controllerSettings;
      return _regenerator().w(function (_context49) {
        while (1) switch (_context49.n) {
          case 0:
            if (_this33.getCurrentControllerId()) {
              _context49.n = 1;
              break;
            }
            return _context49.a(2);
          case 1:
            controllerSettings = getStreamPref("controller.settings");
            controllerSettings[_this33.currentControllerId] = {
              shortcutPresetId: parseInt(_this33.$selectShortcuts.value),
              customizationPresetId: parseInt(_this33.$selectCustomization.value)
            }, setStreamPref("controller.settings", controllerSettings, "ui"), StreamSettings.refreshControllerSettings();
          case 2:
            return _context49.a(2);
        }
      }, _callee49);
    }))();
  }
  static setValue(value) {
    ControllerExtraSettings.updateElements.call(this, value[this.currentControllerId]);
  }
  static updateElements(controllerSetting) {
    if (!controllerSetting) return;
    this.$selectShortcuts.value = controllerSetting.shortcutPresetId.toString(), this.$selectCustomization.value = controllerSetting.customizationPresetId.toString(), ControllerExtraSettings.updateCustomizationSummary.call(this);
  }
}
class SuggestionsSetting {
  static renderSuggestions(e) {
    var _this34 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee50() {
      var $btnSuggest, $content, settingTabGroup, settingTab, _iterator19, _step19, settingTabContent, _iterator20, _step20, setting, prefKey, recommendedDevice, hasRecommendedSettings, deviceType, $suggestedSettings, $select, onClickApply, $btnApply, _t17, _t18, _t19;
      return _regenerator().w(function (_context50) {
        while (1) switch (_context50.p = _context50.n) {
          case 0:
            $btnSuggest = e.target.closest("div");
            $btnSuggest.toggleAttribute("bx-open");
            $content = $btnSuggest.nextElementSibling;
            if (!$content) {
              _context50.n = 1;
              break;
            }
            BxEvent.dispatch($content.querySelector("select"), "input");
            return _context50.a(2);
          case 1:
            _t17 = _regeneratorKeys(_this34.SETTINGS_UI);
          case 2:
            if ((_t18 = _t17()).done) {
              _context50.n = 12;
              break;
            }
            settingTabGroup = _t18.value;
            settingTab = _this34.SETTINGS_UI[settingTabGroup];
            if (!(!settingTab || !settingTab.items || typeof settingTab.items === "function")) {
              _context50.n = 3;
              break;
            }
            return _context50.a(3, 2);
          case 3:
            _iterator19 = _createForOfIteratorHelper(settingTab.items);
            _context50.p = 4;
            _iterator19.s();
          case 5:
            if ((_step19 = _iterator19.n()).done) {
              _context50.n = 8;
              break;
            }
            settingTabContent = _step19.value;
            if (!(!settingTabContent || settingTabContent instanceof HTMLElement || !settingTabContent.items)) {
              _context50.n = 6;
              break;
            }
            return _context50.a(3, 7);
          case 6:
            _iterator20 = _createForOfIteratorHelper(settingTabContent.items);
            try {
              for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
                setting = _step20.value;
                prefKey = void 0;
                if (typeof setting === "string") prefKey = setting;else if (_typeof(setting) === "object") prefKey = setting.pref;
                if (prefKey) _this34.settingLabels[prefKey] = settingTabContent.label;
              }
            } catch (err) {
              _iterator20.e(err);
            } finally {
              _iterator20.f();
            }
          case 7:
            _context50.n = 5;
            break;
          case 8:
            _context50.n = 10;
            break;
          case 9:
            _context50.p = 9;
            _t19 = _context50.v;
            _iterator19.e(_t19);
          case 10:
            _context50.p = 10;
            _iterator19.f();
            return _context50.f(10);
          case 11:
            _context50.n = 2;
            break;
          case 12:
            recommendedDevice = "";
            if (!BX_FLAGS.DeviceInfo.deviceType.includes("android")) {
              _context50.n = 14;
              break;
            }
            if (!BX_FLAGS.DeviceInfo.androidInfo) {
              _context50.n = 14;
              break;
            }
            _context50.n = 13;
            return SuggestionsSetting.getRecommendedSettings.call(_this34, BX_FLAGS.DeviceInfo.androidInfo);
          case 13:
            recommendedDevice = _context50.v;
          case 14:
            hasRecommendedSettings = Object.keys(_this34.suggestedSettings.recommended).length > 0, deviceType = BX_FLAGS.DeviceInfo.deviceType;
            if (deviceType === "android-handheld") SuggestionsSetting.addDefaultSuggestedSetting.call(_this34, "touchController.mode", "off"), SuggestionsSetting.addDefaultSuggestedSetting.call(_this34, "deviceVibration.mode", "on");else if (deviceType === "android") SuggestionsSetting.addDefaultSuggestedSetting.call(_this34, "deviceVibration.mode", "auto");else if (deviceType === "android-tv") SuggestionsSetting.addDefaultSuggestedSetting.call(_this34, "touchController.mode", "off");
            SuggestionsSetting.generateDefaultSuggestedSettings.call(_this34);
            $suggestedSettings = CE("div", {
              class: "bx-suggest-wrapper"
            }), $select = CE("select", !1, hasRecommendedSettings && CE("option", {
              value: "recommended"
            }, t("recommended")), !hasRecommendedSettings && CE("option", {
              value: "highest"
            }, t("highest-quality")), CE("option", {
              value: "default"
            }, t("default")), CE("option", {
              value: "lowest"
            }, t("lowest-quality")));
            $select.addEventListener("input", e2 => {
              var profile = $select.value;
              removeChildElements($suggestedSettings);
              var fragment = document.createDocumentFragment(),
                note;
              if (profile === "recommended") note = t("recommended-settings-for-device", {
                device: recommendedDevice
              });else if (profile === "highest") note = "âš ï¸ " + t("highest-quality-note");
              note && fragment.appendChild(CE("div", {
                class: "bx-suggest-note"
              }, note));
              var settings = _this34.suggestedSettings[profile];
              for (var key in settings) {
                var _getPrefInfo2 = getPrefInfo(key),
                  storage = _getPrefInfo2.storage,
                  definition = _getPrefInfo2.definition,
                  _prefKey = void 0;
                if (storage === STORAGE.Stream) _prefKey = key;else _prefKey = key;
                var suggestedValue = void 0;
                if (definition && definition.transformValue) suggestedValue = definition.transformValue.get.call(definition, settings[_prefKey]);else suggestedValue = settings[_prefKey];
                var currentValue = storage.getSetting(_prefKey, !1),
                  currentValueText = storage.getValueText(_prefKey, currentValue),
                  isSameValue = currentValue === suggestedValue,
                  $child = void 0,
                  $value = void 0;
                if (isSameValue) $value = currentValueText;else {
                  var suggestedValueText = storage.getValueText(_prefKey, suggestedValue);
                  $value = currentValueText + " âž” " + suggestedValueText;
                }
                var $checkbox = void 0,
                  breadcrumb = _this34.settingLabels[_prefKey] + " â¯ " + storage.getLabel(_prefKey),
                  id = escapeCssSelector(`bx_suggest_${_prefKey}`);
                if ($child = CE("div", {
                  class: `bx-suggest-row ${isSameValue ? "bx-suggest-ok" : "bx-suggest-change"}`
                }, $checkbox = CE("input", {
                  type: "checkbox",
                  tabindex: 0,
                  checked: !0,
                  id
                }), CE("label", {
                  for: id
                }, CE("div", {
                  class: "bx-suggest-label"
                }, breadcrumb), CE("div", {
                  class: "bx-suggest-value"
                }, $value))), isSameValue) $checkbox.disabled = !0, $checkbox.checked = !0;
                fragment.appendChild($child);
              }
              $suggestedSettings.appendChild(fragment);
            }), BxEvent.dispatch($select, "input");
            onClickApply = () => {
              var profile = $select.value,
                settings = _this34.suggestedSettings[profile],
                prefKey,
                settingsManager = SettingsManager.getInstance();
              for (prefKey in settings) {
                var suggestedValue = settings[prefKey],
                  $checkBox = $content.querySelector(`#bx_suggest_${escapeCssSelector(prefKey)}`);
                if (!$checkBox.checked || $checkBox.disabled) continue;
                var $control = settingsManager.getElement(prefKey);
                if (!$control) {
                  setPref(prefKey, suggestedValue, "direct");
                  continue;
                }
                var _getPrefInfo3 = getPrefInfo(prefKey),
                  settingDefinition = _getPrefInfo3.definition;
                if (settingDefinition !== null && settingDefinition !== void 0 && settingDefinition.transformValue) suggestedValue = settingDefinition.transformValue.get.call(settingDefinition, suggestedValue);
                if ("setValue" in $control) $control.setValue(suggestedValue);else $control.value = suggestedValue;
                BxEvent.dispatch($control, "input", {
                  manualTrigger: !0
                });
              }
              BxEvent.dispatch($select, "input");
            }, $btnApply = createButton({
              label: t("apply"),
              style: 128 | 64,
              onClick: onClickApply
            });
            $content = CE("div", {
              class: "bx-sub-content-box bx-suggest-box",
              _nearby: {
                orientation: "vertical"
              }
            }, BxSelectElement.create($select), $suggestedSettings, $btnApply, BX_FLAGS.DeviceInfo.deviceType.includes("android") && CE("a", {
              class: "bx-suggest-link bx-focusable",
              href: "https://better-xcloud.github.io/guide/android-webview-tweaks/",
              target: "_blank",
              tabindex: 0
            }, "ðŸ¤“ " + t("how-to-improve-app-performance")), BX_FLAGS.DeviceInfo.deviceType.includes("android") && !hasRecommendedSettings && CE("a", {
              class: "bx-suggest-link bx-focusable",
              href: "https://github.com/redphx/better-xcloud-devices",
              target: "_blank",
              tabindex: 0
            }, t("suggest-settings-link"))), $btnSuggest.insertAdjacentElement("afterend", $content);
          case 15:
            return _context50.a(2);
        }
      }, _callee50, null, [[4, 9, 10, 11]]);
    }))();
  }
  static getRecommendedSettings(androidInfo) {
    var _this35 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee51() {
      var normalize, brand, board, model, url, json, recommended, scriptSettings, base, _iterator21, _step21, profile, key, _t20;
      return _regenerator().w(function (_context51) {
        while (1) switch (_context51.p = _context51.n) {
          case 0:
            normalize = function _normalize(str) {
              return str.toLowerCase().trim().replaceAll(/\s+/g, "-").replaceAll(/-+/g, "-");
            };
            _context51.p = 1;
            brand = androidInfo.brand, board = androidInfo.board, model = androidInfo.model;
            brand = normalize(brand), board = normalize(board), model = normalize(model);
            url = GhPagesUtils.getUrl(`devices/${brand}/${board}-${model}.json`);
            _context51.n = 2;
            return NATIVE_FETCH(url);
          case 2:
            _context51.n = 3;
            return _context51.v.json();
          case 3:
            json = _context51.v;
            recommended = {};
            if (!(json.schema_version !== 2)) {
              _context51.n = 4;
              break;
            }
            return _context51.a(2, null);
          case 4:
            scriptSettings = json.settings.script;
            if (scriptSettings._base) {
              base = typeof scriptSettings._base === "string" ? [scriptSettings._base] : scriptSettings._base;
              _iterator21 = _createForOfIteratorHelper(base);
              try {
                for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
                  profile = _step21.value;
                  Object.assign(recommended, _this35.suggestedSettings[profile]);
                }
              } catch (err) {
                _iterator21.e(err);
              } finally {
                _iterator21.f();
              }
              delete scriptSettings._base;
            }
            for (key in scriptSettings) recommended[key] = scriptSettings[key];
            return _context51.a(2, (BX_FLAGS.DeviceInfo.deviceType = json.device_type, _this35.suggestedSettings.recommended = recommended, json.device_name));
          case 5:
            _context51.p = 5;
            _t20 = _context51.v;
            return _context51.a(2, null);
        }
      }, _callee51, null, [[1, 5]]);
    }))();
  }
  static addDefaultSuggestedSetting(prefKey, value) {
    var key;
    for (key in this.suggestedSettings) if (key !== "default" && !(prefKey in this.suggestedSettings)) this.suggestedSettings[key][prefKey] = value;
  }
  static generateDefaultSuggestedSettings() {
    var key;
    for (key in this.suggestedSettings) {
      if (key === "default") continue;
      var prefKey = void 0;
      for (prefKey in this.suggestedSettings[key]) if (!(prefKey in this.suggestedSettings.default)) this.suggestedSettings.default[prefKey] = getPrefInfo(prefKey).definition.default;
    }
  }
}
class BxKeyBindingButton extends HTMLButtonElement {
  static create(options) {
    var $btn = CE("button", {
      class: "bx-binding-button bx-focusable",
      type: "button"
    });
    return $btn.title = options.title, $btn.isPrompt = !!options.isPrompt, $btn.allowedFlags = options.allowedFlags, $btn.bindKey = BxKeyBindingButton.bindKey.bind($btn), $btn.unbindKey = BxKeyBindingButton.unbindKey.bind($btn), $btn.addEventListener("click", BxKeyBindingButton.onClick.bind($btn)), $btn.addEventListener("contextmenu", BxKeyBindingButton.onContextMenu), $btn.addEventListener("change", options.onChanged), $btn;
  }
  static onClick(e) {
    KeyBindingDialog.getInstance().show({
      $elm: this
    });
  }
  static bindKey(key) {
    var _this$keyInfo, _this$keyInfo2;
    var force = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    if (!key) return;
    if (force || this.keyInfo === null || key.code !== ((_this$keyInfo = this.keyInfo) === null || _this$keyInfo === void 0 ? void 0 : _this$keyInfo.code) || key.modifiers !== ((_this$keyInfo2 = this.keyInfo) === null || _this$keyInfo2 === void 0 ? void 0 : _this$keyInfo2.modifiers)) {
      if (this.textContent = KeyHelper.codeToKeyName(key), this.keyInfo = key, !force) BxEvent.dispatch(this, "change");
    }
  }
  static unbindKey() {
    var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    this.textContent = "", this.keyInfo = null, !force && BxEvent.dispatch(this, "change");
  }
  constructor() {
    super();
    _defineProperty(this, "title", void 0);
    _defineProperty(this, "isPrompt", !1);
    _defineProperty(this, "allowedFlags", void 0);
    _defineProperty(this, "keyInfo", null);
    _defineProperty(this, "bindKey", void 0);
    _defineProperty(this, "unbindKey", void 0);
  }
}
_defineProperty(BxKeyBindingButton, "onContextMenu", e => {
  e.preventDefault();
  var $btn = e.target;
  if (!$btn.disabled) $btn.unbindKey.apply($btn);
});
class KeyBindingDialog {
  constructor() {
    _defineProperty(this, "$dialog", void 0);
    _defineProperty(this, "$wait", void 0);
    _defineProperty(this, "$title", void 0);
    _defineProperty(this, "$inputList", void 0);
    _defineProperty(this, "$overlay", void 0);
    _defineProperty(this, "$currentElm", void 0);
    _defineProperty(this, "countdownIntervalId", void 0);
    _defineProperty(this, "hide", () => {
      this.clearEventListeners(), this.$dialog.classList.add("bx-gone"), this.$overlay.classList.add("bx-gone");
    });
    this.$overlay = CE("div", {
      class: "bx-key-binding-dialog-overlay bx-gone"
    }), this.$overlay.addEventListener("contextmenu", e => e.preventDefault()), document.documentElement.appendChild(this.$overlay), this.$dialog = CE("div", {
      class: "bx-key-binding-dialog bx-gone"
    }, this.$title = CE("h2", {}), CE("div", {
      class: "bx-key-binding-dialog-content"
    }, CE("div", !1, this.$wait = CE("p", {
      class: "bx-blink-me"
    }), this.$inputList = CE("ul", !1, CE("li", {
      _dataset: {
        flag: 1
      }
    }, t("keyboard-key")), CE("li", {
      _dataset: {
        flag: 2
      }
    }, t("modifiers-note")), CE("li", {
      _dataset: {
        flag: 4
      }
    }, t("mouse-click")), CE("li", {
      _dataset: {
        flag: 8
      }
    }, t("mouse-wheel"))), CE("i", !1, t("press-esc-to-cancel"))))), this.$dialog.addEventListener("contextmenu", e => e.preventDefault()), document.documentElement.appendChild(this.$dialog);
  }
  show(options) {
    this.$currentElm = options.$elm, this.addEventListeners();
    var allowedFlags = this.$currentElm.allowedFlags;
    this.$inputList.dataset.flags = "[" + allowedFlags.join("][") + "]", document.activeElement && document.activeElement.blur(), this.$title.textContent = this.$currentElm.title, this.$title.classList.toggle("bx-prompt", this.$currentElm.isPrompt), this.$dialog.classList.remove("bx-gone"), this.$overlay.classList.remove("bx-gone"), this.startCountdown();
  }
  startCountdown() {
    this.stopCountdown();
    var count = 9;
    this.$wait.textContent = `[${count}] ${t("waiting-for-input")}`, this.countdownIntervalId = window.setInterval(() => {
      if (count -= 1, count === 0) {
        this.stopCountdown(), this.hide();
        return;
      }
      this.$wait.textContent = `[${count}] ${t("waiting-for-input")}`;
    }, 1000);
  }
  stopCountdown() {
    this.countdownIntervalId && clearInterval(this.countdownIntervalId), this.countdownIntervalId = null;
  }
  addEventListeners() {
    var allowedFlags = this.$currentElm.allowedFlags;
    if (allowedFlags.includes(1)) window.addEventListener("keyup", this);
    if (allowedFlags.includes(4)) window.addEventListener("mousedown", this);
    if (allowedFlags.includes(8)) window.addEventListener("wheel", this);
  }
  clearEventListeners() {
    window.removeEventListener("keyup", this), window.removeEventListener("mousedown", this), window.removeEventListener("wheel", this);
  }
  handleEvent(e) {
    var allowedFlags = this.$currentElm.allowedFlags,
      handled = !1,
      valid = !1;
    switch (e.type) {
      case "wheel":
        if (handled = !0, allowedFlags.includes(8)) valid = !0;
        break;
      case "mousedown":
        if (handled = !0, allowedFlags.includes(4)) valid = !0;
        break;
      case "keyup":
        if (handled = !0, allowedFlags.includes(1)) {
          var keyboardEvent = e;
          if (valid = keyboardEvent.code !== "Escape", valid && allowedFlags.includes(2)) {
            var key = keyboardEvent.key;
            valid = key !== "Control" && key !== "Shift" && key !== "Alt", handled = valid;
          }
        }
        break;
    }
    if (handled) {
      if (e.preventDefault(), e.stopPropagation(), valid) this.$currentElm.bindKey(KeyHelper.getKeyFromEvent(e)), this.stopCountdown();else this.startCountdown();
      window.setTimeout(this.hide, 200);
    }
  }
}
_KeyBindingDialog = KeyBindingDialog;
_defineProperty(KeyBindingDialog, "instance", void 0);
_defineProperty(KeyBindingDialog, "getInstance", () => {
  var _KeyBindingDialog$ins;
  return (_KeyBindingDialog$ins = _KeyBindingDialog.instance) !== null && _KeyBindingDialog$ins !== void 0 ? _KeyBindingDialog$ins : _KeyBindingDialog.instance = new _KeyBindingDialog();
});
class MkbMappingManagerDialog extends BaseProfileManagerDialog {
  constructor(title) {
    super(title, MkbMappingPresetsTable.getInstance());
    _defineProperty(this, "KEYS_PER_BUTTON", 2);
    _defineProperty(this, "BUTTONS_ORDER", [16, 12, 13, 14, 15, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100, 101, 102, 103, 11, 200, 201, 202, 203]);
    _defineProperty(this, "allKeyElements", []);
    _defineProperty(this, "$mouseMapTo", void 0);
    _defineProperty(this, "$mouseSensitivityX", void 0);
    _defineProperty(this, "$mouseSensitivityY", void 0);
    _defineProperty(this, "$mouseDeadzone", void 0);
    _defineProperty(this, "$unbindNote", void 0);
    _defineProperty(this, "onBindingKey", e => {
      if (e.target.disabled) return;
      if (e.button !== 0) return;
    });
    _defineProperty(this, "onKeyChanged", e => {
      var $current = e.target,
        keyInfo = $current.keyInfo;
      if (keyInfo) {
        var _iterator22 = _createForOfIteratorHelper(this.allKeyElements),
          _step22;
        try {
          for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
            var _$elm$keyInfo;
            var $elm = _step22.value;
            if ($elm !== $current && ((_$elm$keyInfo = $elm.keyInfo) === null || _$elm$keyInfo === void 0 ? void 0 : _$elm$keyInfo.code) === keyInfo.code) $elm.unbindKey(!0);
          }
        } catch (err) {
          _iterator22.e(err);
        } finally {
          _iterator22.f();
        }
      }
      this.savePreset();
    });
    this.render();
  }
  parseDataset($btn) {
    var dataset = $btn.dataset;
    return {
      keySlot: parseInt(dataset.keySlot),
      buttonIndex: parseInt(dataset.buttonIndex)
    };
  }
  render() {
    var $rows = CE("div", !1, this.$unbindNote = CE("i", {
      class: "bx-mkb-note"
    }, t("right-click-to-unbind")));
    var _iterator23 = _createForOfIteratorHelper(this.BUTTONS_ORDER),
      _step23;
    try {
      for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
        var buttonIndex = _step23.value;
        var _GamepadKeyName$butto = _slicedToArray(GamepadKeyName[buttonIndex], 2),
          buttonName = _GamepadKeyName$butto[0],
          buttonPrompt = _GamepadKeyName$butto[1],
          $elm = void 0,
          $fragment = document.createDocumentFragment();
        for (var i = 0; i < this.KEYS_PER_BUTTON; i++) $elm = BxKeyBindingButton.create({
          title: buttonPrompt,
          isPrompt: !0,
          allowedFlags: [1, 4, 8],
          onChanged: this.onKeyChanged
        }), $elm.dataset.buttonIndex = buttonIndex.toString(), $elm.dataset.keySlot = i.toString(), $elm.addEventListener("mouseup", this.onBindingKey), $fragment.appendChild($elm), this.allKeyElements.push($elm);
        var $keyRow = CE("div", {
          class: "bx-mkb-key-row",
          _nearby: {
            orientation: "horizontal"
          }
        }, CE("label", {
          title: buttonName
        }, buttonPrompt), $fragment);
        $rows.appendChild($keyRow);
      }
    } catch (err) {
      _iterator23.e(err);
    } finally {
      _iterator23.f();
    }
    var savePreset = () => this.savePreset(),
      $extraSettings = CE("div", !1, createSettingRow(t("map-mouse-to"), this.$mouseMapTo = BxSelectElement.create(CE("select", {
        _on: {
          input: savePreset
        }
      }, CE("option", {
        value: 2
      }, t("right-stick")), CE("option", {
        value: 1
      }, t("left-stick")), CE("option", {
        value: 0
      }, t("off"))))), createSettingRow(t("horizontal-sensitivity"), this.$mouseSensitivityX = BxNumberStepper.create("hor_sensitivity", 0, 1, 300, {
        suffix: "%",
        exactTicks: 50
      }, savePreset)), createSettingRow(t("vertical-sensitivity"), this.$mouseSensitivityY = BxNumberStepper.create("ver_sensitivity", 0, 1, 300, {
        suffix: "%",
        exactTicks: 50
      }, savePreset)), createSettingRow(t("deadzone-counterweight"), this.$mouseDeadzone = BxNumberStepper.create("deadzone_counterweight", 0, 1, 50, {
        suffix: "%",
        exactTicks: 10
      }, savePreset)));
    this.$content = CE("div", !1, $rows, $extraSettings);
  }
  switchPreset(id) {
    var preset = this.allPresets.data[id];
    if (!preset) {
      this.currentPresetId = 0;
      return;
    }
    var presetData = preset.data;
    this.currentPresetId = id;
    var isDefaultPreset = id <= 0;
    this.updateButtonStates(), this.$unbindNote.classList.toggle("bx-gone", isDefaultPreset);
    var _iterator24 = _createForOfIteratorHelper(this.allKeyElements),
      _step24;
    try {
      for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
        var $elm = _step24.value;
        var _this$parseDataset = this.parseDataset($elm),
          buttonIndex = _this$parseDataset.buttonIndex,
          keySlot = _this$parseDataset.keySlot,
          buttonKeys = presetData.mapping[buttonIndex];
        if (buttonKeys && buttonKeys[keySlot]) $elm.bindKey({
          code: buttonKeys[keySlot]
        }, !0);else $elm.unbindKey(!0);
        $elm.disabled = isDefaultPreset;
      }
    } catch (err) {
      _iterator24.e(err);
    } finally {
      _iterator24.f();
    }
    var mouse = presetData.mouse;
    this.$mouseMapTo.value = mouse.mapTo.toString(), this.$mouseSensitivityX.value = mouse.sensitivityX.toString(), this.$mouseSensitivityY.value = mouse.sensitivityY.toString(), this.$mouseDeadzone.value = mouse.deadzoneCounterweight.toString(), this.$mouseMapTo.disabled = isDefaultPreset, this.$mouseSensitivityX.dataset.disabled = isDefaultPreset.toString(), this.$mouseSensitivityY.dataset.disabled = isDefaultPreset.toString(), this.$mouseDeadzone.dataset.disabled = isDefaultPreset.toString();
  }
  savePreset() {
    var presetData = deepClone(this.presetsDb.BLANK_PRESET_DATA);
    var _iterator25 = _createForOfIteratorHelper(this.allKeyElements),
      _step25;
    try {
      for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
        var $elm = _step25.value;
        var _this$parseDataset2 = this.parseDataset($elm),
          buttonIndex = _this$parseDataset2.buttonIndex,
          keySlot = _this$parseDataset2.keySlot,
          mapping = presetData.mapping;
        if (!mapping[buttonIndex]) mapping[buttonIndex] = [];
        if (!$elm.keyInfo) delete mapping[buttonIndex][keySlot];else mapping[buttonIndex][keySlot] = $elm.keyInfo.code;
      }
    } catch (err) {
      _iterator25.e(err);
    } finally {
      _iterator25.f();
    }
    var mouse = presetData.mouse;
    mouse.mapTo = parseInt(this.$mouseMapTo.value), mouse.sensitivityX = parseInt(this.$mouseSensitivityX.value), mouse.sensitivityY = parseInt(this.$mouseSensitivityY.value), mouse.deadzoneCounterweight = parseInt(this.$mouseDeadzone.value);
    var oldPreset = this.allPresets.data[this.currentPresetId],
      newPreset = {
        id: this.currentPresetId,
        name: oldPreset.name,
        data: presetData
      };
    this.presetsDb.updatePreset(newPreset), this.allPresets.data[this.currentPresetId] = newPreset;
  }
  onBeforeUnmount() {
    StreamSettings.refreshMkbSettings(), super.onBeforeUnmount();
  }
}
_MkbMappingManagerDialog = MkbMappingManagerDialog;
_defineProperty(MkbMappingManagerDialog, "instance", void 0);
_defineProperty(MkbMappingManagerDialog, "getInstance", () => {
  var _MkbMappingManagerDia;
  return (_MkbMappingManagerDia = _MkbMappingManagerDialog.instance) !== null && _MkbMappingManagerDia !== void 0 ? _MkbMappingManagerDia : _MkbMappingManagerDialog.instance = new _MkbMappingManagerDialog(t("virtual-controller"));
});
class KeyboardShortcutsManagerDialog extends BaseProfileManagerDialog {
  constructor(title) {
    super(title, KeyboardShortcutsTable.getInstance());
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "$unbindNote", void 0);
    _defineProperty(this, "allKeyElements", []);
    _defineProperty(this, "onKeyChanged", e => {
      var $current = e.target,
        keyInfo = $current.keyInfo;
      if (keyInfo) {
        var _iterator26 = _createForOfIteratorHelper(this.allKeyElements),
          _step26;
        try {
          for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
            var _$elm$keyInfo2, _$elm$keyInfo3;
            var $elm = _step26.value;
            if ($elm === $current) continue;
            if (((_$elm$keyInfo2 = $elm.keyInfo) === null || _$elm$keyInfo2 === void 0 ? void 0 : _$elm$keyInfo2.code) === keyInfo.code && ((_$elm$keyInfo3 = $elm.keyInfo) === null || _$elm$keyInfo3 === void 0 ? void 0 : _$elm$keyInfo3.modifiers) === keyInfo.modifiers) $elm.unbindKey(!0);
          }
        } catch (err) {
          _iterator26.e(err);
        } finally {
          _iterator26.f();
        }
      }
      this.savePreset();
    });
    var $rows = CE("div", {
      class: "bx-keyboard-shortcuts-manager-container"
    });
    for (var groupLabel in SHORTCUT_ACTIONS) {
      var items = SHORTCUT_ACTIONS[groupLabel];
      if (!items) continue;
      var $fieldSet = CE("fieldset", !1, CE("legend", !1, groupLabel));
      for (var action in items) {
        var crumbs = items[action];
        if (!crumbs) continue;
        var label = crumbs.join(" â¯ "),
          $btn = BxKeyBindingButton.create({
            title: label,
            isPrompt: !1,
            onChanged: this.onKeyChanged,
            allowedFlags: [1, 2]
          });
        $btn.classList.add("bx-full-width"), $btn.dataset.action = action, this.allKeyElements.push($btn);
        var $row = createSettingRow(label, CE("div", {
          class: "bx-binding-button-wrapper"
        }, $btn));
        $fieldSet.appendChild($row);
      }
      if ($fieldSet.childElementCount > 1) $rows.appendChild($fieldSet);
    }
    this.$content = CE("div", !1, this.$unbindNote = CE("i", {
      class: "bx-mkb-note"
    }, t("right-click-to-unbind")), $rows);
  }
  parseDataset($btn) {
    return {
      action: $btn.dataset.action
    };
  }
  switchPreset(id) {
    var preset = this.allPresets.data[id];
    if (!preset) {
      this.currentPresetId = 0;
      return;
    }
    var presetData = preset.data;
    this.currentPresetId = id;
    var isDefaultPreset = id <= 0;
    this.updateButtonStates(), this.$unbindNote.classList.toggle("bx-gone", isDefaultPreset);
    var _iterator27 = _createForOfIteratorHelper(this.allKeyElements),
      _step27;
    try {
      for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
        var $elm = _step27.value;
        var _this$parseDataset3 = this.parseDataset($elm),
          action = _this$parseDataset3.action,
          keyInfo = presetData.mapping[action];
        if (keyInfo) $elm.bindKey(keyInfo, !0);else $elm.unbindKey(!0);
        $elm.disabled = isDefaultPreset;
      }
    } catch (err) {
      _iterator27.e(err);
    } finally {
      _iterator27.f();
    }
  }
  savePreset() {
    var presetData = deepClone(this.presetsDb.BLANK_PRESET_DATA);
    var _iterator28 = _createForOfIteratorHelper(this.allKeyElements),
      _step28;
    try {
      for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
        var $elm = _step28.value;
        var _this$parseDataset4 = this.parseDataset($elm),
          action = _this$parseDataset4.action,
          mapping = presetData.mapping;
        if ($elm.keyInfo) mapping[action] = $elm.keyInfo;
      }
    } catch (err) {
      _iterator28.e(err);
    } finally {
      _iterator28.f();
    }
    var oldPreset = this.allPresets.data[this.currentPresetId],
      newPreset = {
        id: this.currentPresetId,
        name: oldPreset.name,
        data: presetData
      };
    this.presetsDb.updatePreset(newPreset), this.allPresets.data[this.currentPresetId] = newPreset;
  }
  onBeforeUnmount() {
    StreamSettings.refreshKeyboardShortcuts(), super.onBeforeUnmount();
  }
}
_KeyboardShortcutsManagerDialog = KeyboardShortcutsManagerDialog;
_defineProperty(KeyboardShortcutsManagerDialog, "instance", void 0);
_defineProperty(KeyboardShortcutsManagerDialog, "getInstance", () => {
  var _KeyboardShortcutsMan;
  return (_KeyboardShortcutsMan = _KeyboardShortcutsManagerDialog.instance) !== null && _KeyboardShortcutsMan !== void 0 ? _KeyboardShortcutsMan : _KeyboardShortcutsManagerDialog.instance = new _KeyboardShortcutsManagerDialog(t("keyboard-shortcuts"));
});
class MkbExtraSettings extends HTMLElement {
  constructor() {
    super(...arguments);
    _defineProperty(this, "$mappingPresets", void 0);
    _defineProperty(this, "$shortcutsPresets", void 0);
    _defineProperty(this, "updateLayout", void 0);
    _defineProperty(this, "saveMkbSettings", void 0);
    _defineProperty(this, "saveShortcutsSettings", void 0);
  }
  static renderSettings() {
    var $container = document.createDocumentFragment();
    $container.updateLayout = MkbExtraSettings.updateLayout.bind($container), $container.saveMkbSettings = MkbExtraSettings.saveMkbSettings.bind($container), $container.saveShortcutsSettings = MkbExtraSettings.saveShortcutsSettings.bind($container);
    var $mappingPresets = BxSelectElement.create(CE("select", {
        autocomplete: "off",
        _on: {
          input: $container.saveMkbSettings
        }
      })),
      $shortcutsPresets = BxSelectElement.create(CE("select", {
        autocomplete: "off",
        _on: {
          input: $container.saveShortcutsSettings
        }
      }));
    return $container.append(...(getGlobalPref("mkb.enabled") ? [createSettingRow(t("virtual-controller"), CE("div", {
      class: "bx-preset-row",
      _nearby: {
        orientation: "horizontal"
      }
    }, $mappingPresets, createButton({
      title: t("manage"),
      icon: BxIcon.MANAGE,
      style: 64 | 1 | 512,
      onClick: () => MkbMappingManagerDialog.getInstance().show({
        id: parseInt($container.$mappingPresets.value)
      })
    })), {
      multiLines: !0,
      onContextMenu: this.boundOnContextMenu,
      pref: "mkb.p1.preset.mappingId"
    }), createSettingRow(t("virtual-controller-slot"), this.settingsManager.getElement("mkb.p1.slot"), {
      onContextMenu: this.boundOnContextMenu,
      pref: "mkb.p1.slot"
    })] : []), createSettingRow(t("in-game-keyboard-shortcuts"), CE("div", {
      class: "bx-preset-row",
      _nearby: {
        orientation: "horizontal"
      }
    }, $shortcutsPresets, createButton({
      title: t("manage"),
      icon: BxIcon.MANAGE,
      style: 64 | 1 | 512,
      onClick: () => KeyboardShortcutsManagerDialog.getInstance().show({
        id: parseInt($container.$shortcutsPresets.value)
      })
    })), {
      multiLines: !0,
      onContextMenu: this.boundOnContextMenu,
      pref: "keyboardShortcuts.preset.inGameId"
    })), $container.$mappingPresets = $mappingPresets, $container.$shortcutsPresets = $shortcutsPresets, this.settingsManager.setElement("keyboardShortcuts.preset.inGameId", $shortcutsPresets), this.settingsManager.setElement("mkb.p1.preset.mappingId", $mappingPresets), $container.updateLayout(), this.onMountedCallbacks.push(() => {
      $container.updateLayout();
    }), $container;
  }
  static updateLayout() {
    var _this36 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee52() {
      var mappingPresets, shortcutsPresets;
      return _regenerator().w(function (_context52) {
        while (1) switch (_context52.n) {
          case 0:
            _context52.n = 1;
            return MkbMappingPresetsTable.getInstance().getPresets();
          case 1:
            mappingPresets = _context52.v;
            renderPresetsList(_this36.$mappingPresets, mappingPresets, getStreamPref("mkb.p1.preset.mappingId"));
            _context52.n = 2;
            return KeyboardShortcutsTable.getInstance().getPresets();
          case 2:
            shortcutsPresets = _context52.v;
            renderPresetsList(_this36.$shortcutsPresets, shortcutsPresets, getStreamPref("keyboardShortcuts.preset.inGameId"), {
              addOffValue: !0
            });
          case 3:
            return _context52.a(2);
        }
      }, _callee52);
    }))();
  }
  static saveMkbSettings() {
    var _this37 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee53() {
      var presetId;
      return _regenerator().w(function (_context53) {
        while (1) switch (_context53.n) {
          case 0:
            presetId = parseInt(_this37.$mappingPresets.value);
            setStreamPref("mkb.p1.preset.mappingId", presetId, "ui");
          case 1:
            return _context53.a(2);
        }
      }, _callee53);
    }))();
  }
  static saveShortcutsSettings() {
    var _this38 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee54() {
      var presetId;
      return _regenerator().w(function (_context54) {
        while (1) switch (_context54.n) {
          case 0:
            presetId = parseInt(_this38.$shortcutsPresets.value);
            setStreamPref("keyboardShortcuts.preset.inGameId", presetId, "ui");
          case 1:
            return _context54.a(2);
        }
      }, _callee54);
    }))();
  }
}
class SettingsDialog extends NavigationDialog {
  constructor() {
    super();
    _defineProperty(this, "LOG_TAG", "SettingsNavigationDialog");
    _defineProperty(this, "$container", void 0);
    _defineProperty(this, "$tabs", void 0);
    _defineProperty(this, "$tabContents", void 0);
    _defineProperty(this, "$btnReload", void 0);
    _defineProperty(this, "$btnGlobalReload", void 0);
    _defineProperty(this, "$noteGlobalReload", void 0);
    _defineProperty(this, "$btnSuggestion", void 0);
    _defineProperty(this, "$streamSettingsSelection", void 0);
    _defineProperty(this, "renderFullSettings", void 0);
    _defineProperty(this, "boundOnContextMenu", void 0);
    _defineProperty(this, "suggestedSettings", {
      recommended: {},
      default: {},
      lowest: {},
      highest: {}
    });
    _defineProperty(this, "settingLabels", {});
    _defineProperty(this, "settingsManager", void 0);
    _defineProperty(this, "TAB_GLOBAL_ITEMS", [{
      group: "general",
      label: t("better-xcloud"),
      helpUrl: "https://better-xcloud.github.io/features/",
      items: [$parent => {
        var PREF_LATEST_VERSION = getGlobalPref("version.latest"),
          topButtons = [];
        if (!SCRIPT_VERSION.includes("beta") && PREF_LATEST_VERSION && PREF_LATEST_VERSION != SCRIPT_VERSION) {
          var opts = {
            label: "ðŸŒŸ " + t("new-version-available", {
              version: PREF_LATEST_VERSION
            }),
            style: 1 | 64 | 128
          };
          if (AppInterface && AppInterface.updateLatestScript) opts.onClick = e => AppInterface.updateLatestScript();else opts.url = "https://github.com/redphx/better-xcloud/releases/latest";
          topButtons.push(createButton(opts));
        }
        if (AppInterface) topButtons.push(createButton({
          label: t("app-settings"),
          icon: BxIcon.STREAM_SETTINGS,
          style: 128 | 64,
          onClick: e => {
            AppInterface.openAppSettings && AppInterface.openAppSettings(), this.hide();
          }
        }));else if (UserAgent.getDefault().toLowerCase().includes("android")) topButtons.push(createButton({
          label: "ðŸ”¥ " + t("install-android"),
          style: 128 | 64,
          url: "https://better-xcloud.github.io/android"
        }));
        this.$btnGlobalReload = createButton({
          label: t("settings-reload"),
          classes: ["bx-settings-reload-button", "bx-gone"],
          style: 64 | 128,
          onClick: e => {
            this.reloadPage();
          }
        }), topButtons.push(this.$btnGlobalReload), this.$noteGlobalReload = CE("span", {
          class: "bx-settings-reload-note"
        }, t("settings-reload-note")), topButtons.push(this.$noteGlobalReload), this.$btnSuggestion = CE("div", {
          class: "bx-suggest-toggler bx-focusable",
          tabindex: 0
        }, CE("label", !1, t("suggest-settings")), CE("span", !1, "â¯")), this.$btnSuggestion.addEventListener("click", SuggestionsSetting.renderSuggestions.bind(this)), topButtons.push(this.$btnSuggestion);
        var $div = CE("div", {
          class: "bx-top-buttons",
          _nearby: {
            orientation: "vertical"
          }
        }, ...topButtons);
        $parent.appendChild($div);
      }, {
        pref: "bx.locale",
        multiLines: !0
      }, "server.bypassRestriction", "ui.controllerFriendly"]
    }, {
      group: "server",
      label: t("server"),
      items: [{
        pref: "server.region",
        multiLines: !0
      }, {
        pref: "stream.locale",
        multiLines: !0
      }, "server.ipv6.prefer"]
    }, {
      group: "stream",
      label: t("stream"),
      items: ["stream.video.resolution", "stream.video.codecProfile", "stream.video.maxBitrate", "audio.volume.booster.enabled", "screenshot.applyFilters", "audio.mic.onPlaying", "game.fortnite.forceConsole", "stream.video.combineAudio"]
    }, _objectSpread({
      requiredVariants: "full",
      group: "mkb",
      label: t("mouse-and-keyboard"),
      items: ["nativeMkb.mode", {
        pref: "nativeMkb.forcedGames",
        multiLines: !0,
        note: CE("a", {
          href: "https://github.com/redphx/better-xcloud/discussions/574",
          target: "_blank"
        }, t("unofficial-game-list"))
      }, "mkb.enabled", "mkb.cursor.hideIdle"]
    }, !STATES.browser.capabilities.emulatedNativeMkb && (!STATES.userAgent.capabilities.mkb || !STATES.browser.capabilities.mkb) ? {
      unsupported: !0,
      unsupportedNote: CE("a", {
        href: "https://github.com/redphx/better-xcloud/issues/206#issuecomment-1920475657",
        target: "_blank"
      }, "âš ï¸ " + t("browser-unsupported-feature"))
    } : {}), _objectSpread({
      requiredVariants: "full",
      group: "touch-control",
      label: t("touch-controller"),
      items: [{
        pref: "touchController.mode",
        note: CE("a", {
          href: "https://github.com/redphx/better-xcloud/discussions/241",
          target: "_blank"
        }, t("unofficial-game-list"))
      }, "touchController.autoOff", "touchController.opacity.default", "touchController.style.standard", "touchController.style.custom"]
    }, !STATES.userAgent.capabilities.touch ? {
      unsupported: !0,
      unsupportedNote: "âš ï¸ " + t("device-unsupported-touch")
    } : {}), {
      group: "ui",
      label: t("ui"),
      items: ["ui.layout", "ui.theme", "ui.imageQuality", "ui.gameCard.waitTime.show", "ui.controllerStatus.show", "ui.streamMenu.simplify", "ui.splashVideo.skip", !AppInterface && "ui.hideScrollbar", "ui.systemMenu.hideHandle", "ui.feedbackDialog.disabled", "ui.reduceAnimations", {
        pref: "ui.hideSections",
        multiLines: !0
      }, {
        pref: "block.features",
        multiLines: !0
      }]
    }, {
      requiredVariants: "full",
      group: "game-bar",
      label: t("game-bar"),
      items: ["gameBar.position"]
    }, {
      group: "loading-screen",
      label: t("loading-screen"),
      items: ["loadingScreen.gameArt.show", "loadingScreen.waitTime.show", "loadingScreen.rocket"]
    }, {
      group: "other",
      label: t("other"),
      items: ["block.tracking"]
    }, {
      group: "advanced",
      label: t("advanced"),
      items: [{
        pref: "userAgent.profile",
        multiLines: !0,
        onCreated: (setting, $control) => {
          var defaultUserAgent = window.navigator.orgUserAgent || window.navigator.userAgent,
            $inpCustomUserAgent = CE("input", {
              type: "text",
              placeholder: defaultUserAgent,
              autocomplete: "off",
              class: "bx-settings-custom-user-agent",
              tabindex: 0
            });
          $inpCustomUserAgent.addEventListener("input", e => {
            var profile = $control.value,
              custom = e.target.value.trim();
            UserAgent.updateStorage(profile, custom), this.onGlobalSettingChanged(e);
          }), $control.insertAdjacentElement("afterend", $inpCustomUserAgent), setNearby($inpCustomUserAgent.parentElement, {
            orientation: "vertical"
          });
        }
      }]
    }, {
      group: "footer",
      items: [$parent => {
        try {
          var appVersion = document.querySelector("meta[name=gamepass-app-version]").content,
            appDate = new Date(document.querySelector("meta[name=gamepass-app-date]").content).toISOString().substring(0, 10);
          $parent.appendChild(CE("div", {
            class: "bx-settings-app-version"
          }, `xCloud website version ${appVersion} (${appDate})`));
        } catch (e) {}
      }, $parent => {
        $parent.appendChild(CE("a", {
          class: "bx-donation-link",
          href: "https://ko-fi.com/redphx",
          target: "_blank",
          tabindex: 0
        }, `â¤ï¸ ${t("support-better-xcloud")}`));
      }, $parent => {
        $parent.appendChild(createButton({
          label: t("clear-data"),
          style: 4 | 16 | 128 | 64,
          onClick: e => {
            if (confirm(t("clear-data-confirm"))) clearAllData();
          }
        }));
      }, $parent => {
        $parent.appendChild(CE("div", {
          class: "bx-debug-info"
        }, createButton({
          label: "Debug info",
          style: 8 | 128 | 64,
          onClick: e => {
            var $button = e.target.closest("button");
            if (!$button) return;
            var $pre = $button.nextElementSibling;
            if (!$pre) {
              var debugInfo = deepClone(BX_FLAGS.DeviceInfo);
              debugInfo.settings = JSON.parse(window.localStorage.getItem("BetterXcloud") || "{}"), $pre = CE("pre", {
                class: "bx-focusable bx-gone",
                tabindex: 0,
                _on: {
                  click: function () {
                    var _click = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee55(e2) {
                      return _regenerator().w(function (_context55) {
                        while (1) switch (_context55.n) {
                          case 0:
                            _context55.n = 1;
                            return copyToClipboard(e2.target.innerText);
                          case 1:
                            return _context55.a(2);
                        }
                      }, _callee55);
                    }));
                    function click(_x7) {
                      return _click.apply(this, arguments);
                    }
                    return click;
                  }()
                }
              }, "```\n" + JSON.stringify(debugInfo, null, "  ") + "\n```"), $button.insertAdjacentElement("afterend", $pre);
            }
            $pre.classList.toggle("bx-gone"), $pre.scrollIntoView();
          }
        })));
      }]
    }]);
    _defineProperty(this, "TAB_DISPLAY_ITEMS", [{
      requiredVariants: "full",
      group: "audio",
      label: t("audio"),
      helpUrl: "https://better-xcloud.github.io/ingame-features/#audio",
      items: [{
        pref: "audio.volume",
        params: {
          disabled: !getGlobalPref("audio.volume.booster.enabled")
        },
        onCreated: (setting, $elm) => {
          var $range = $elm.querySelector("input[type=range");
          BxEventBus.Stream.on("setting.changed", payload => {
            var settingKey = payload.settingKey;
            if (settingKey === "audio.volume") $range.value = getStreamPref(settingKey).toString(), BxEvent.dispatch($range, "input", {
              ignoreOnChange: !0
            });
          });
        }
      }]
    }, {
      group: "video",
      label: t("video"),
      helpUrl: "https://better-xcloud.github.io/ingame-features/#video",
      items: ["video.player.type", "video.maxFps", "video.player.powerPreference", "video.processing", "video.processing.mode", "video.ratio", "video.position", "video.processing.sharpness", "video.saturation", "video.contrast", "video.brightness"]
    }]);
    _defineProperty(this, "TAB_CONTROLLER_ITEMS", [{
      group: "controller",
      label: t("controller"),
      helpUrl: "https://better-xcloud.github.io/ingame-features/#controller",
      items: ["localCoOp.enabled", "controller.pollingRate", $parent => {
        $parent.appendChild(ControllerExtraSettings.renderSettings.apply(this));
      }]
    }, STATES.userAgent.capabilities.touch && {
      group: "touch-control",
      label: t("touch-controller"),
      items: [{
        label: t("layout"),
        content: CE("select", {
          disabled: !0
        }, CE("option", !1, t("default"))),
        onCreated: (setting, $elm) => {
          $elm.addEventListener("input", e => {
            TouchController.applyCustomLayout($elm.value, 1000);
          }), window.addEventListener(BxEvent.CUSTOM_TOUCH_LAYOUTS_LOADED, e => {
            var customLayouts = TouchController.getCustomLayouts();
            while ($elm.firstChild) $elm.removeChild($elm.firstChild);
            if ($elm.disabled = !customLayouts, !customLayouts) {
              $elm.appendChild(CE("option", {
                value: ""
              }, t("default"))), $elm.value = "", $elm.dispatchEvent(new Event("input"));
              return;
            }
            var $fragment = document.createDocumentFragment();
            for (var key in customLayouts.layouts) {
              var layout = customLayouts.layouts[key],
                name = void 0;
              if (layout.author) name = `${layout.name} (${layout.author})`;else name = layout.name;
              var $option = CE("option", {
                value: key
              }, name);
              $fragment.appendChild($option);
            }
            $elm.appendChild($fragment), $elm.value = customLayouts.default_layout;
          });
        }
      }]
    }, STATES.browser.capabilities.deviceVibration && {
      group: "device",
      label: t("device"),
      items: [{
        pref: "deviceVibration.mode",
        multiLines: !0,
        unsupported: !STATES.browser.capabilities.deviceVibration
      }, {
        pref: "deviceVibration.intensity",
        unsupported: !STATES.browser.capabilities.deviceVibration
      }]
    }]);
    _defineProperty(this, "TAB_MKB_ITEMS", [{
      requiredVariants: "full",
      group: "mkb",
      label: t("mouse-and-keyboard"),
      helpUrl: "https://better-xcloud.github.io/mouse-and-keyboard/",
      items: [$parent => {
        $parent.appendChild(MkbExtraSettings.renderSettings.apply(this));
      }]
    }, NativeMkbHandler.isAllowed() && {
      requiredVariants: "full",
      group: "native-mkb",
      label: t("native-mkb"),
      items: ["nativeMkb.scroll.sensitivityY", "nativeMkb.scroll.sensitivityX"]
    }]);
    _defineProperty(this, "TAB_STATS_ITEMS", [{
      group: "stats",
      label: t("stream-stats"),
      helpUrl: "https://better-xcloud.github.io/stream-stats/",
      items: ["stats.showWhenPlaying", "stats.quickGlance.enabled", "stats.items", "stats.position", "stats.textSize", "stats.opacity.all", "stats.opacity.background", "stats.colors"]
    }]);
    _defineProperty(this, "SETTINGS_UI", {
      global: {
        group: "global",
        icon: BxIcon.HOME,
        items: this.TAB_GLOBAL_ITEMS
      },
      stream: {
        group: "stream",
        icon: BxIcon.DISPLAY,
        items: this.TAB_DISPLAY_ITEMS
      },
      controller: {
        group: "controller",
        icon: BxIcon.CONTROLLER,
        items: this.TAB_CONTROLLER_ITEMS,
        requiredVariants: "full"
      },
      mkb: {
        group: "mkb",
        icon: BxIcon.NATIVE_MKB,
        items: this.TAB_MKB_ITEMS,
        requiredVariants: "full"
      },
      stats: {
        group: "stats",
        icon: BxIcon.STREAM_STATS,
        items: this.TAB_STATS_ITEMS
      }
    });
    _defineProperty(this, "onTabClicked", e => {
      var $svg = e.target.closest("svg"),
        $child,
        children = Array.from(this.$tabContents.children);
      for (var _i6 = 0, _children2 = children; _i6 < _children2.length; _i6++) {
        $child = _children2[_i6];
        if ($child.dataset.tabGroup === $svg.dataset.group) $child.classList.remove("bx-gone"), calculateSelectBoxes($child);else if ($child.dataset.tabGroup) $child.classList.add("bx-gone");
      }
      this.$streamSettingsSelection.classList.toggle("bx-gone", $svg.dataset.group === "global");
      for (var _i7 = 0, _Array$from = Array.from(this.$tabs.children); _i7 < _Array$from.length; _i7++) {
        var $child2 = _Array$from[_i7];
        $child2.classList.remove("bx-active");
      }
      $svg.classList.add("bx-active");
    });
    _defineProperty(this, "onGlobalSettingChanged", e => {
      PatcherCache.getInstance().clear(), this.$btnReload.classList.add("bx-danger"), this.$noteGlobalReload.classList.add("bx-gone"), this.$btnGlobalReload.classList.remove("bx-gone"), this.$btnGlobalReload.classList.add("bx-danger");
    });
    BxLogger.info(this.LOG_TAG, "constructor()"), this.boundOnContextMenu = this.onContextMenu.bind(this), this.settingsManager = SettingsManager.getInstance(), this.renderFullSettings = STATES.supportedRegion && STATES.isSignedIn, this.setupDialog(), this.onMountedCallbacks.push(() => {
      if (onChangeVideoPlayerType(), STATES.userAgent.capabilities.touch) BxEvent.dispatch(window, BxEvent.CUSTOM_TOUCH_LAYOUTS_LOADED);
      var $selectUserAgent = document.querySelector(`#bx_setting_${escapeCssSelector("userAgent.profile")}`);
      if ($selectUserAgent) $selectUserAgent.disabled = !0, BxEvent.dispatch($selectUserAgent, "input", {}), $selectUserAgent.disabled = !1;
    }), BxEventBus.Stream.on("gameSettings.switched", _ref7 => {
      var id = _ref7.id;
      this.$tabContents.dataset.gameId = id.toString();
    });
  }
  getDialog() {
    return this;
  }
  getContent() {
    return this.$container;
  }
  onMounted() {
    super.onMounted();
  }
  isOverlayVisible() {
    return !STATES.isPlaying;
  }
  reloadPage() {
    this.$btnGlobalReload.disabled = !0, this.$btnGlobalReload.firstElementChild.textContent = t("settings-reloading"), this.hide(), FullscreenText.getInstance().show(t("settings-reloading")), window.location.reload();
  }
  isSupportedVariant(requiredVariants) {
    if (typeof requiredVariants === "undefined") return !0;
    return requiredVariants = typeof requiredVariants === "string" ? [requiredVariants] : requiredVariants, requiredVariants.includes(SCRIPT_VARIANT);
  }
  renderTab(settingTab) {
    var $svg = createSvgIcon(settingTab.icon);
    return $svg.dataset.group = settingTab.group, $svg.tabIndex = 0, $svg.addEventListener("click", this.onTabClicked), $svg;
  }
  onContextMenu(e) {
    e.preventDefault();
    var $elm = e.target;
    $elm instanceof HTMLElement && this.resetHighlightedSetting($elm);
  }
  renderServerSetting(setting) {
    var selectedValue = getGlobalPref("server.region"),
      continents = {
        "america-north": {
          label: t("continent-north-america")
        },
        "america-south": {
          label: t("continent-south-america")
        },
        asia: {
          label: t("continent-asia")
        },
        australia: {
          label: t("continent-australia")
        },
        europe: {
          label: t("continent-europe")
        },
        other: {
          label: t("other")
        }
      },
      $control = CE("select", {
        id: `bx_setting_${escapeCssSelector(setting.pref)}`,
        tabindex: 0
      });
    $control.name = $control.id, $control.addEventListener("input", e => {
      setGlobalPref(setting.pref, e.target.value, "ui"), this.onGlobalSettingChanged(e);
    }), setting.options = {};
    for (var regionName in STATES.serverRegions) {
      var region = STATES.serverRegions[regionName],
        value = regionName,
        label = `${region.shortName} - ${regionName}`;
      if (region.isDefault) {
        if (label += ` (${t("default")})`, value = "default", selectedValue === regionName) selectedValue = "default";
      }
      setting.options[value] = label;
      var $option = CE("option", {
          value
        }, label),
        continent = continents[region.contintent];
      if (!continent.children) continent.children = [];
      continent.children.push($option);
    }
    var fragment = document.createDocumentFragment(),
      key;
    for (key in continents) {
      var _continent = continents[key];
      if (!_continent.children) continue;
      fragment.appendChild(CE("optgroup", {
        label: _continent.label
      }, ..._continent.children));
    }
    return $control.appendChild(fragment), $control.disabled = Object.keys(STATES.serverRegions).length === 0, $control.value = selectedValue, $control;
  }
  renderSettingRow(settingTab, $tabContent, settingTabContent, setting) {
    var _this39 = this;
    if (typeof setting === "string") setting = {
      pref: setting
    };
    var pref = setting.pref,
      $control;
    if (setting.content) {
      if (typeof setting.content === "function") $control = setting.content.apply(this);else $control = setting.content;
    } else if (!setting.unsupported) {
      if (pref === "server.region") $control = this.renderServerSetting(setting);else if (pref === "bx.locale") $control = SettingElement.fromPref(pref, /*#__PURE__*/function () {
        var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee56(e) {
          var newLocale, timeoutId;
          return _regenerator().w(function (_context56) {
            while (1) switch (_context56.n) {
              case 0:
                newLocale = e.target.value;
                if (getGlobalPref("ui.controllerFriendly")) {
                  timeoutId = e.target.timeoutId;
                  timeoutId && window.clearTimeout(timeoutId), e.target.timeoutId = window.setTimeout(() => {
                    Translations.refreshLocale(newLocale), Translations.updateTranslations();
                  }, 500);
                } else Translations.refreshLocale(newLocale), Translations.updateTranslations();
                _this39.onGlobalSettingChanged(e);
              case 1:
                return _context56.a(2);
            }
          }, _callee56);
        }));
        return function (_x8) {
          return _ref8.apply(this, arguments);
        };
      }());else if (pref === "userAgent.profile") $control = SettingElement.fromPref("userAgent.profile", e => {
        var value = e.target.value,
          isCustom = value === "custom",
          userAgent2 = UserAgent.get(value);
        UserAgent.updateStorage(value);
        var $inp = $control.nextElementSibling;
        $inp.value = userAgent2, $inp.readOnly = !isCustom, $inp.disabled = !isCustom, !e.target.disabled && this.onGlobalSettingChanged(e);
      });else if ($control = this.settingsManager.getElement(pref, setting.params), settingTab.group === "global") $control.addEventListener("input", this.onGlobalSettingChanged);
      if ($control instanceof HTMLSelectElement) $control = BxSelectElement.create($control);
    }
    var prefDefinition = null;
    if (pref) prefDefinition = getPrefInfo(pref).definition;
    if (prefDefinition && !this.isSupportedVariant(prefDefinition.requiredVariants)) return;
    var label = (prefDefinition === null || prefDefinition === void 0 ? void 0 : prefDefinition.label) || setting.label || "",
      note = (prefDefinition === null || prefDefinition === void 0 ? void 0 : prefDefinition.note) || setting.note,
      unsupportedNote = (prefDefinition === null || prefDefinition === void 0 ? void 0 : prefDefinition.unsupportedNote) || setting.unsupportedNote,
      experimental = (prefDefinition === null || prefDefinition === void 0 ? void 0 : prefDefinition.experimental) || setting.experimental;
    if (typeof note === "function") note = note();
    if (typeof unsupportedNote === "function") unsupportedNote = unsupportedNote();
    if (settingTabContent.label && setting.pref) {
      if (prefDefinition !== null && prefDefinition !== void 0 && prefDefinition.suggest) typeof prefDefinition.suggest.lowest !== "undefined" && (this.suggestedSettings.lowest[setting.pref] = prefDefinition.suggest.lowest), typeof prefDefinition.suggest.highest !== "undefined" && (this.suggestedSettings.highest[setting.pref] = prefDefinition.suggest.highest);
    }
    if (experimental) if (label = "ðŸ§ª " + label, !note) note = t("experimental");else note = `${t("experimental")}: ${note}`;
    var $note;
    if (unsupportedNote) $note = CE("div", {
      class: "bx-settings-dialog-note"
    }, unsupportedNote);else if (note) $note = CE("div", {
      class: "bx-settings-dialog-note"
    }, note);
    var $row = createSettingRow(label, !(prefDefinition !== null && prefDefinition !== void 0 && prefDefinition.unsupported) && $control, {
      $note,
      multiLines: setting.multiLines,
      icon: prefDefinition === null || prefDefinition === void 0 ? void 0 : prefDefinition.labelIcon,
      onContextMenu: this.boundOnContextMenu,
      pref
    });
    if (pref) $row.htmlFor = `bx_setting_${escapeCssSelector(pref)}`;
    if ($row.dataset.type = settingTabContent.group, !STATES.supportedRegion && setting.pref === "server.bypassRestriction") $row.classList.add("bx-settings-important-row");
    $tabContent.appendChild($row), !(prefDefinition !== null && prefDefinition !== void 0 && prefDefinition.unsupported) && setting.onCreated && setting.onCreated(setting, $control);
  }
  renderSettingsSection(settingTab, sections) {
    var $tabContent = CE("div", {
      class: "bx-gone",
      _dataset: {
        tabGroup: settingTab.group
      }
    });
    var _iterator29 = _createForOfIteratorHelper(sections),
      _step29;
    try {
      for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
        var section = _step29.value;
        if (!section) continue;
        if (section instanceof HTMLElement) {
          $tabContent.appendChild(section);
          continue;
        }
        if (!this.isSupportedVariant(section.requiredVariants)) continue;
        if (!this.renderFullSettings && settingTab.group === "global" && section.group !== "general" && section.group !== "footer") continue;
        var label = section.label;
        if (label === t("better-xcloud")) {
          if (label += " " + SCRIPT_VERSION, SCRIPT_VARIANT === "lite") label += " (Lite)";
          label = createButton({
            label,
            url: "https://github.com/redphx/better-xcloud/releases",
            style: 4096 | 16 | 64
          });
        }
        if (label) {
          var $title = CE("h2", {
            _nearby: {
              orientation: "horizontal"
            }
          }, CE("span", !1, label), section.helpUrl && createButton({
            icon: BxIcon.QUESTION,
            style: 8 | 64,
            url: section.helpUrl,
            title: t("help")
          }));
          $tabContent.appendChild($title);
        }
        if (section.unsupportedNote) {
          var $note = CE("b", {
            class: "bx-note-unsupported"
          }, section.unsupportedNote);
          $tabContent.appendChild($note);
        }
        if (section.unsupported) continue;
        if (section.content) {
          $tabContent.appendChild(section.content);
          continue;
        }
        section.items = section.items || [];
        var _iterator30 = _createForOfIteratorHelper(section.items),
          _step30;
        try {
          for (_iterator30.s(); !(_step30 = _iterator30.n()).done;) {
            var setting = _step30.value;
            if (setting === !1) continue;
            if (typeof setting === "function") {
              setting.apply(this, [$tabContent]);
              continue;
            }
            this.renderSettingRow(settingTab, $tabContent, section, setting);
          }
        } catch (err) {
          _iterator30.e(err);
        } finally {
          _iterator30.f();
        }
      }
    } catch (err) {
      _iterator29.e(err);
    } finally {
      _iterator29.f();
    }
    return $tabContent;
  }
  setupDialog() {
    var $tabs,
      $tabContents,
      $container = CE("div", {
        class: "bx-settings-dialog",
        _nearby: {
          orientation: "horizontal"
        }
      }, CE("div", {
        class: "bx-settings-tabs-container",
        _nearby: {
          orientation: "vertical",
          focus: () => {
            return this.dialogManager.focus($tabs);
          },
          loop: direction => {
            if (direction === 1 || direction === 3) return this.focusVisibleTab(direction === 1 ? "last" : "first"), !0;
            return !1;
          }
        }
      }, $tabs = CE("div", {
        class: "bx-settings-tabs bx-hide-scroll-bar",
        _nearby: {
          focus: () => this.focusActiveTab()
        }
      }), CE("div", !1, this.$btnReload = createButton({
        icon: BxIcon.REFRESH,
        style: 64 | 32,
        onClick: e => {
          this.reloadPage();
        }
      }), createButton({
        icon: BxIcon.CLOSE,
        style: 64 | 32,
        onClick: e => {
          this.dialogManager.hide();
        }
      }))), CE("div", {
        class: "bx-settings-tab-contents",
        _nearby: {
          orientation: "vertical",
          loop: direction => {
            if (direction === 1 || direction === 3) return this.focusVisibleSetting(direction === 1 ? "last" : "first"), !0;
            return !1;
          }
        }
      }, this.$streamSettingsSelection = SettingsManager.getInstance().getStreamSettingsSelection(), $tabContents = CE("div", {
        class: "bx-settings-tab-content",
        _nearby: {
          orientation: "vertical",
          focus: () => this.jumpToSettingGroup("next")
        }
      })));
    this.$container = $container, this.$tabs = $tabs, this.$tabContents = $tabContents, $container.addEventListener("click", e => {
      if (e.target === $container) e.preventDefault(), e.stopPropagation(), this.hide();
    });
    var settingTabGroup;
    for (settingTabGroup in this.SETTINGS_UI) {
      var settingTab = this.SETTINGS_UI[settingTabGroup];
      if (!settingTab) continue;
      if (!this.isSupportedVariant(settingTab.requiredVariants)) continue;
      if (settingTab.group !== "global" && !this.renderFullSettings) continue;
      var $svg = this.renderTab(settingTab);
      $tabs.appendChild($svg);
      var $tabContent = this.renderSettingsSection.call(this, settingTab, settingTab.items);
      $tabContents.appendChild($tabContent);
    }
    $tabs.firstElementChild.dispatchEvent(new Event("click"));
  }
  focusTab(tabId) {
    var $tab = this.$container.querySelector(`.bx-settings-tabs svg[data-group=${tabId}]`);
    $tab && $tab.dispatchEvent(new Event("click"));
  }
  focusIfNeeded() {
    this.jumpToSettingGroup("next");
  }
  focusActiveTab() {
    var $currentTab = this.$tabs.querySelector(".bx-active");
    return $currentTab && $currentTab.focus(), !0;
  }
  focusVisibleSetting() {
    var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "first";
    var controls = Array.from(this.$tabContents.querySelectorAll("div[data-tab-group]:not(.bx-gone) > *"));
    if (!controls.length) return !1;
    if (type === "last") controls.reverse();
    for (var _i8 = 0, _controls = controls; _i8 < _controls.length; _i8++) {
      var $control = _controls[_i8];
      if (!($control instanceof HTMLElement)) continue;
      var $focusable = this.dialogManager.findFocusableElement($control);
      if ($focusable) {
        if (this.dialogManager.focus($focusable)) return !0;
      }
    }
    return !1;
  }
  focusVisibleTab() {
    var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "first";
    var tabs = Array.from(this.$tabs.querySelectorAll("svg:not(.bx-gone)"));
    if (!tabs.length) return !1;
    if (type === "last") tabs.reverse();
    for (var _i9 = 0, _tabs = tabs; _i9 < _tabs.length; _i9++) {
      var $tab = _tabs[_i9];
      if (this.dialogManager.focus($tab)) return !0;
    }
    return !1;
  }
  jumpToSettingGroup(direction) {
    var $tabContent = this.$tabContents.querySelector("div[data-tab-group]:not(.bx-gone)");
    if (!$tabContent) return !1;
    var $header,
      $focusing = document.activeElement;
    if (!$focusing || !$tabContent.contains($focusing)) $header = $tabContent.querySelector("h2");else {
      var $parent = $focusing.closest("[data-tab-group] > *"),
        siblingProperty = direction === "next" ? "nextSibling" : "previousSibling",
        $tmp = $parent,
        times = 0;
      while (!0) {
        if (!$tmp) break;
        if ($tmp.tagName === "H2") {
          var _$tmp$nextElementSibl;
          if ($header = $tmp, !((_$tmp$nextElementSibl = $tmp.nextElementSibling) !== null && _$tmp$nextElementSibl !== void 0 && _$tmp$nextElementSibl.classList.contains("bx-note-unsupported"))) {
            if (++times, direction === "next" || times >= 2) break;
          }
        }
        $tmp = $tmp[siblingProperty];
      }
    }
    var $target;
    if ($header) $target = this.dialogManager.findNextTarget($header, 3, !1);
    if ($target) return this.dialogManager.focus($target);
    return !1;
  }
  resetHighlightedSetting($elm) {
    var targetGameId = SettingsManager.getInstance().getTargetGameId();
    if (targetGameId < 0) return;
    if (!$elm) $elm = document.activeElement instanceof HTMLElement ? document.activeElement : void 0;
    var $row = $elm === null || $elm === void 0 ? void 0 : $elm.closest("div[data-tab-group] > .bx-settings-row");
    if (!$row) return;
    var pref = $row.prefKey;
    if (!pref) alert("Pref not found: " + $row.id);
    if (!isStreamPref(pref)) return;
    var deleted = STORAGE.Stream.deleteSettingByGame(targetGameId, pref);
    if (deleted) BxEventBus.Stream.emit("setting.changed", {
      storageKey: `${"BetterXcloud.Stream"}.${targetGameId}`,
      settingKey: pref
    });
    return deleted;
  }
  handleKeyPress(key) {
    var handled = !0;
    switch (key) {
      case "Tab":
        this.focusActiveTab();
        break;
      case "Home":
        this.focusVisibleSetting("first");
        break;
      case "End":
        this.focusVisibleSetting("last");
        break;
      case "PageUp":
        this.jumpToSettingGroup("previous");
        break;
      case "PageDown":
        this.jumpToSettingGroup("next");
        break;
      case "KeyQ":
        this.resetHighlightedSetting();
        break;
      default:
        handled = !1;
        break;
    }
    return handled;
  }
  handleGamepad(button) {
    var handled = !0;
    switch (button) {
      case 1:
        var $focusing = document.activeElement;
        if ($focusing && this.$tabs.contains($focusing)) this.hide();else this.focusActiveTab();
        break;
      case 4:
      case 5:
        this.focusActiveTab();
        break;
      case 6:
        this.jumpToSettingGroup("previous");
        break;
      case 7:
        this.jumpToSettingGroup("next");
        break;
      case 2:
        this.resetHighlightedSetting();
        break;
      default:
        handled = !1;
        break;
    }
    return handled;
  }
}
_SettingsDialog = SettingsDialog;
_defineProperty(SettingsDialog, "instance", void 0);
_defineProperty(SettingsDialog, "getInstance", () => {
  var _SettingsDialog$insta;
  return (_SettingsDialog$insta = _SettingsDialog.instance) !== null && _SettingsDialog$insta !== void 0 ? _SettingsDialog$insta : _SettingsDialog.instance = new _SettingsDialog();
});
class ScreenshotManager {
  constructor() {
    _defineProperty(this, "LOG_TAG", "ScreenshotManager");
    _defineProperty(this, "$download", void 0);
    _defineProperty(this, "$canvas", void 0);
    _defineProperty(this, "canvasContext", void 0);
    BxLogger.info(this.LOG_TAG, "constructor()"), this.$download = CE("a"), this.$canvas = CE("canvas", {
      class: "bx-gone"
    }), this.canvasContext = this.$canvas.getContext("2d", {
      alpha: !1,
      willReadFrequently: !1
    });
  }
  updateCanvasSize(width, height) {
    this.$canvas.width = width, this.$canvas.height = height;
  }
  updateCanvasFilters(filters) {
    this.canvasContext.filter = filters;
  }
  onAnimationEnd(e) {
    e.target.classList.remove("bx-taking-screenshot");
  }
  takeScreenshot(callback) {
    var _streamPlayerManager$;
    var currentStream = STATES.currentStream,
      streamPlayerManager = currentStream.streamPlayerManager,
      $canvas = this.$canvas;
    if (!streamPlayerManager || !$canvas) return;
    var $player;
    if (getGlobalPref("screenshot.applyFilters")) $player = streamPlayerManager.getPlayerElement();else $player = streamPlayerManager.getPlayerElement("video");
    if (!$player || !$player.isConnected) return;
    var canvasContext = this.canvasContext;
    if ($player instanceof HTMLCanvasElement) (_streamPlayerManager$ = streamPlayerManager.getCanvasPlayer()) === null || _streamPlayerManager$ === void 0 || _streamPlayerManager$.updateFrame();
    canvasContext.drawImage($player, 0, 0);
    var $gameStream = $player.closest("#game-stream");
    if ($gameStream) $gameStream.addEventListener("animationend", this.onAnimationEnd, {
      once: !0
    }), $gameStream.classList.add("bx-taking-screenshot");
    if (AppInterface) {
      var data = $canvas.toDataURL("image/png").split(";base64,")[1];
      AppInterface.saveScreenshot(currentStream.titleSlug, data), canvasContext.clearRect(0, 0, $canvas.width, $canvas.height), callback && callback();
      return;
    }
    $canvas.toBlob(blob => {
      if (!blob) return;
      var now = +new Date(),
        $download = this.$download;
      $download.download = `${currentStream.titleSlug}-${now}.png`, $download.href = URL.createObjectURL(blob), $download.click(), URL.revokeObjectURL($download.href), $download.href = "", $download.download = "", canvasContext.clearRect(0, 0, $canvas.width, $canvas.height), callback && callback();
    }, "image/png");
  }
}
_ScreenshotManager = ScreenshotManager;
_defineProperty(ScreenshotManager, "instance", void 0);
_defineProperty(ScreenshotManager, "getInstance", () => {
  var _ScreenshotManager$in;
  return (_ScreenshotManager$in = _ScreenshotManager.instance) !== null && _ScreenshotManager$in !== void 0 ? _ScreenshotManager$in : _ScreenshotManager.instance = new _ScreenshotManager();
});
class RendererShortcut {
  static toggleVisibility() {
    var $mediaContainer = document.querySelector('#game-stream div[data-testid="media-container"]');
    if (!$mediaContainer) {
      BxEventBus.Stream.emit("video.visibility.changed", {
        isVisible: !0
      });
      return;
    }
    $mediaContainer.classList.toggle("bx-gone");
    var isVisible = !$mediaContainer.classList.contains("bx-gone");
    limitVideoPlayerFps(isVisible ? getStreamPref("video.maxFps") : 0), BxEventBus.Stream.emit("video.visibility.changed", {
      isVisible
    });
  }
}
class TrueAchievements {
  constructor() {
    _defineProperty(this, "LOG_TAG", "TrueAchievements");
    _defineProperty(this, "$link", void 0);
    _defineProperty(this, "$button", void 0);
    _defineProperty(this, "$hiddenLink", void 0);
    _defineProperty(this, "onClick", e => {
      var _window$BX_EXPOSED$di;
      e.preventDefault(), (_window$BX_EXPOSED$di = window.BX_EXPOSED.dialogRoutes) === null || _window$BX_EXPOSED$di === void 0 ? void 0 : _window$BX_EXPOSED$di.closeAll();
      var dataset = this.$link.dataset;
      this.open(!0, dataset.xboxTitleId, dataset.id);
    });
    BxLogger.info(this.LOG_TAG, "constructor()"), this.$link = createButton({
      label: t("true-achievements"),
      url: "#",
      icon: BxIcon.TRUE_ACHIEVEMENTS,
      style: 64 | 8 | 128 | 8192,
      onClick: this.onClick
    }), this.$button = createButton({
      label: t("true-achievements"),
      title: t("true-achievements"),
      icon: BxIcon.TRUE_ACHIEVEMENTS,
      style: 64,
      onClick: this.onClick
    }), this.$hiddenLink = CE("a", {
      target: "_blank"
    });
  }
  updateIds(xboxTitleId, id) {
    var $link = this.$link,
      $button = this.$button;
    if (clearDataSet($link), clearDataSet($button), xboxTitleId) $link.dataset.xboxTitleId = xboxTitleId, $button.dataset.xboxTitleId = xboxTitleId;
    if (id) $link.dataset.id = id, $button.dataset.id = id;
  }
  injectAchievementsProgress($elm) {
    if (SCRIPT_VARIANT !== "full") return;
    var $parent = $elm.parentElement,
      $div = CE("div", {
        class: "bx-guide-home-achievements-progress"
      }, $elm),
      xboxTitleId;
    try {
      var $container = $parent.closest("div[class*=AchievementsPreview-module__container]");
      if ($container) xboxTitleId = getReactProps($container).children.props.data.data.xboxTitleId;
    } catch (e) {}
    if (!xboxTitleId) xboxTitleId = this.getStreamXboxTitleId();
    if (typeof xboxTitleId !== "undefined") xboxTitleId = xboxTitleId.toString();
    if (this.updateIds(xboxTitleId), document.body.dataset.mediaType === "tv") $div.appendChild(this.$link);else $div.appendChild(this.$button);
    $parent.appendChild($div);
  }
  injectAchievementDetailPage($parent) {
    if (SCRIPT_VARIANT !== "full") return;
    var props = getReactProps($parent);
    if (!props) return;
    try {
      var achievementList = props.children.props.data.data,
        $header = $parent.querySelector("div[class*=AchievementDetailHeader]"),
        achievementName = getReactProps($header).children[0].props.achievementName,
        id,
        xboxTitleId;
      var _iterator31 = _createForOfIteratorHelper(achievementList),
        _step31;
      try {
        for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
          var achiev = _step31.value;
          if (achiev.name === achievementName) {
            id = achiev.id, xboxTitleId = achiev.title.id;
            break;
          }
        }
      } catch (err) {
        _iterator31.e(err);
      } finally {
        _iterator31.f();
      }
      if (id) this.updateIds(xboxTitleId, id), $parent.appendChild(this.$link);
    } catch (e) {}
  }
  getStreamXboxTitleId() {
    var _STATES$currentStream5;
    return STATES.currentStream.xboxTitleId || ((_STATES$currentStream5 = STATES.currentStream.titleInfo) === null || _STATES$currentStream5 === void 0 ? void 0 : _STATES$currentStream5.details.xboxTitleId);
  }
  open(override, xboxTitleId, id) {
    if (!xboxTitleId || xboxTitleId === "undefined") xboxTitleId = this.getStreamXboxTitleId();
    if (AppInterface !== null && AppInterface !== void 0 && AppInterface.openTrueAchievementsLink) {
      AppInterface.openTrueAchievementsLink(override, xboxTitleId === null || xboxTitleId === void 0 ? void 0 : xboxTitleId.toString(), id === null || id === void 0 ? void 0 : id.toString());
      return;
    }
    var url = "https://www.trueachievements.com";
    if (xboxTitleId) {
      if (url += `/deeplink/${xboxTitleId}`, id) url += `/${id}`;
    }
    this.$hiddenLink.href = url, this.$hiddenLink.click();
  }
}
_TrueAchievements = TrueAchievements;
_defineProperty(TrueAchievements, "instance", void 0);
_defineProperty(TrueAchievements, "getInstance", () => {
  var _TrueAchievements$ins;
  return (_TrueAchievements$ins = _TrueAchievements.instance) !== null && _TrueAchievements$ins !== void 0 ? _TrueAchievements$ins : _TrueAchievements.instance = new _TrueAchievements();
});
class VirtualControllerShortcut {
  static pressXboxButton() {
    var streamSession = window.BX_EXPOSED.streamSession;
    if (!streamSession) return;
    var released = generateVirtualControllerMapping(0),
      pressed = generateVirtualControllerMapping(0, {
        Nexus: 1,
        VirtualPhysicality: 1024
      });
    streamSession.onVirtualGamepadInput("systemMenu", performance.now(), [pressed]), setTimeout(() => {
      streamSession.onVirtualGamepadInput("systemMenu", performance.now(), [released]);
    }, 100);
  }
}
class ShortcutHandler {
  static runAction(action) {
    var _STATES$currentStream6, _NativeMkbHandler$get4, _EmulatedMkbHandler$g4;
    switch (action) {
      case "bx.settings.show":
        SettingsDialog.getInstance().show();
        break;
      case "stream.screenshot.capture":
        ScreenshotManager.getInstance().takeScreenshot();
        break;
      case "stream.video.toggle":
        RendererShortcut.toggleVisibility();
        break;
      case "stream.stats.toggle":
        StreamStats.getInstance().toggle();
        break;
      case "stream.microphone.toggle":
        MicrophoneShortcut.toggle();
        break;
      case "stream.menu.show":
        StreamUiShortcut.showHideStreamMenu();
        break;
      case "stream.sound.toggle":
        SoundShortcut.muteUnmute();
        break;
      case "stream.volume.inc":
        SoundShortcut.adjustGainNodeVolume(10);
        break;
      case "stream.volume.dec":
        SoundShortcut.adjustGainNodeVolume(-10);
        break;
      case "device.brightness.inc":
      case "device.brightness.dec":
      case "device.sound.toggle":
      case "device.volume.inc":
      case "device.volume.dec":
        AppInterface && AppInterface.runShortcut && AppInterface.runShortcut(action);
        break;
      case "mkb.toggle":
        if ((_STATES$currentStream6 = STATES.currentStream.titleInfo) !== null && _STATES$currentStream6 !== void 0 && _STATES$currentStream6.details.hasMkbSupport) (_NativeMkbHandler$get4 = NativeMkbHandler.getInstance()) === null || _NativeMkbHandler$get4 === void 0 || _NativeMkbHandler$get4.toggle();else (_EmulatedMkbHandler$g4 = EmulatedMkbHandler.getInstance()) === null || _EmulatedMkbHandler$g4 === void 0 || _EmulatedMkbHandler$g4.toggle();
        break;
      case "ta.open":
        TrueAchievements.getInstance().open(!1);
        break;
      case "controller.xbox.press":
        VirtualControllerShortcut.pressXboxButton();
        break;
    }
  }
}
class ControllerShortcut {
  static reset(index) {
    ControllerShortcut.buttonsCache[index] = [], ControllerShortcut.buttonsStatus[index] = [];
  }
  static handle(gamepad) {
    var controllerSettings = window.BX_STREAM_SETTINGS.controllers[gamepad.id];
    if (!controllerSettings) return !1;
    var actions = controllerSettings.shortcuts;
    if (!actions) return !1;
    var gamepadIndex = gamepad.index;
    ControllerShortcut.buttonsCache[gamepadIndex] = ControllerShortcut.buttonsStatus[gamepadIndex].slice(0), ControllerShortcut.buttonsStatus[gamepadIndex] = [];
    var pressed = [],
      otherButtonPressed = !1,
      entries = gamepad.buttons.entries(),
      index,
      button;
    var _iterator32 = _createForOfIteratorHelper(entries),
      _step32;
    try {
      var _loop3 = function _loop3() {
        var _step32$value = _slicedToArray(_step32.value, 2);
        index = _step32$value[0];
        button = _step32$value[1];
        if (button.pressed && index !== 16) {
          if (otherButtonPressed = !0, pressed[index] = !0, actions[index] && !ControllerShortcut.buttonsCache[gamepadIndex][index]) {
            var idx = index;
            setTimeout(() => ShortcutHandler.runAction(actions[idx]), 0);
          }
        }
      };
      for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
        _loop3();
      }
    } catch (err) {
      _iterator32.e(err);
    } finally {
      _iterator32.f();
    }
    return ControllerShortcut.buttonsStatus[gamepadIndex] = pressed, otherButtonPressed;
  }
}
_defineProperty(ControllerShortcut, "buttonsCache", {});
_defineProperty(ControllerShortcut, "buttonsStatus", {});
var FeatureGates = {
    PwaPrompt: !1,
    EnableWifiWarnings: !1,
    EnableUpdateRequiredPage: !1,
    ShowForcedUpdateScreen: !1,
    EnableTakControlResizing: !0,
    EnableLazyLoadedHome: !1,
    EnableRemotePlay: !getGlobalPref("block.features").includes("remote-play"),
    EnableConsoles: !getGlobalPref("block.features").includes("remote-play")
  },
  nativeMkbMode = getGlobalPref("nativeMkb.mode");
if (nativeMkbMode !== "default") FeatureGates.EnableMouseAndKeyboard = nativeMkbMode === "on";
var blockFeatures = getGlobalPref("block.features");
if (blockFeatures.includes("chat")) FeatureGates.EnableGuideChatTab = !1;
if (blockFeatures.includes("friends")) FeatureGates.EnableFriendsAndFollowers = !1;
if (blockFeatures.includes("byog")) FeatureGates.EnableBYOG = !1, FeatureGates.EnableBYOGPurchase = !1;
if (BX_FLAGS.FeatureGates) FeatureGates = Object.assign(BX_FLAGS.FeatureGates, FeatureGates);
class LocalCoOpManager {
  constructor() {
    _defineProperty(this, "supportedIds", void 0);
    BxEventBus.Script.once("list.localCoOp.updated", e => {
      this.supportedIds = e.ids;
    }), this.supportedIds = GhPagesUtils.getLocalCoOpList(), console.log("this.supportedIds", this.supportedIds);
  }
  isSupported(productId) {
    return this.supportedIds.has(productId);
  }
}
_LocalCoOpManager = LocalCoOpManager;
_defineProperty(LocalCoOpManager, "instance", void 0);
_defineProperty(LocalCoOpManager, "getInstance", () => {
  var _LocalCoOpManager$ins;
  return (_LocalCoOpManager$ins = _LocalCoOpManager.instance) !== null && _LocalCoOpManager$ins !== void 0 ? _LocalCoOpManager$ins : _LocalCoOpManager.instance = new _LocalCoOpManager();
});
var BxExposed = {
  getTitleInfo: () => STATES.currentStream.titleInfo,
  modifyPreloadedState: state => {
    var LOG_TAG3 = "PreloadState";
    try {
      state.appContext.requestInfo.userAgent = window.navigator.userAgent;
    } catch (e) {
      BxLogger.error(LOG_TAG3, e);
    }
    try {
      for (var exp in FeatureGates) state.experiments.overrideFeatureGates[exp.toLocaleLowerCase()] = FeatureGates[exp];
    } catch (e) {
      BxLogger.error(LOG_TAG3, e);
    }
    try {
      var sigls = state.xcloud.sigls;
      if (STATES.userAgent.capabilities.touch) {
        var customList = TouchController.getCustomList(),
          siglId = "ce573635-7c18-4d0c-9d68-90b932393470";
        if (siglId in sigls) {
          var _sigls$9c86f07aF3e;
          var allGames = sigls[siglId].data.products;
          customList = customList.filter(id => allGames.includes(id)), (_sigls$9c86f07aF3e = sigls["9c86f07a-f3e8-45ad-82a0-a1f759597059"]) === null || _sigls$9c86f07aF3e === void 0 ? void 0 : _sigls$9c86f07aF3e.data.products.push(...customList);
        } else BxLogger.warning(LOG_TAG3, "Sigl not found: " + siglId);
      }
    } catch (e) {
      BxLogger.error(LOG_TAG3, e);
    }
    try {
      var _sigls$8fa264dd124f;
      var _sigls = state.xcloud.sigls;
      if (BX_FLAGS.ForceNativeMkbTitles) (_sigls$8fa264dd124f = _sigls["8fa264dd-124f-4af3-97e8-596fcdf4b486"]) === null || _sigls$8fa264dd124f === void 0 || _sigls$8fa264dd124f.data.products.push(...BX_FLAGS.ForceNativeMkbTitles);
    } catch (e) {
      BxLogger.error(LOG_TAG3, e);
    }
    try {
      state.uhf.headerMode = "Off", state.uhf.footerMode = "Off";
    } catch (e) {
      BxLogger.error(LOG_TAG3, e);
    }
    try {
      var xCloud = state.xcloud.authentication.authStatusByStrategy.XCloud;
      if (xCloud.type === 3 && xCloud.error.type === "UnsupportedMarketError") window.stop(), window.location.href = "https://www.xbox.com/en-US/play";
    } catch (e) {
      BxLogger.error(LOG_TAG3, e);
    }
    return state;
  },
  modifyTitleInfo: function modifyTitleInfo(titleInfo) {
    var _BX_FLAGS$ForceNative;
    titleInfo = deepClone(titleInfo);
    var supportedInputTypes = titleInfo.details.supportedInputTypes;
    if ((_BX_FLAGS$ForceNative = BX_FLAGS.ForceNativeMkbTitles) !== null && _BX_FLAGS$ForceNative !== void 0 && _BX_FLAGS$ForceNative.includes(titleInfo.details.productId)) supportedInputTypes.push("MKB");
    if (getGlobalPref("nativeMkb.mode") === "off") supportedInputTypes = supportedInputTypes.filter(i => i !== "MKB");
    if (titleInfo.details.hasMkbSupport = supportedInputTypes.includes("MKB"), STATES.userAgent.capabilities.touch) {
      var touchControllerAvailability = getGlobalPref("touchController.mode");
      if (touchControllerAvailability !== "off" && getGlobalPref("touchController.autoOff")) {
        var gamepads = window.navigator.getGamepads(),
          gamepadFound = !1;
        var _iterator33 = _createForOfIteratorHelper(gamepads),
          _step33;
        try {
          for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
            var gamepad = _step33.value;
            if (gamepad && gamepad.connected) {
              gamepadFound = !0;
              break;
            }
          }
        } catch (err) {
          _iterator33.e(err);
        } finally {
          _iterator33.f();
        }
        gamepadFound && (touchControllerAvailability = "off");
      }
      if (touchControllerAvailability === "off") supportedInputTypes = supportedInputTypes.filter(i => i !== "CustomTouchOverlay" && i !== "GenericTouch"), titleInfo.details.supportedTabs = [];
      if (titleInfo.details.hasNativeTouchSupport = supportedInputTypes.includes("NativeTouch"), titleInfo.details.hasTouchSupport = titleInfo.details.hasNativeTouchSupport || supportedInputTypes.includes("CustomTouchOverlay") || supportedInputTypes.includes("GenericTouch"), !titleInfo.details.hasTouchSupport && touchControllerAvailability === "all") titleInfo.details.hasFakeTouchSupport = !0, supportedInputTypes.push("GenericTouch");
    }
    return titleInfo.details.supportedInputTypes = supportedInputTypes, STATES.currentStream.titleInfo = titleInfo, BxEventBus.Script.emit("titleInfo.ready", {}), titleInfo;
  },
  setupGainNode: ($media, audioStream) => {
    if ($media instanceof HTMLAudioElement) $media.muted = !0, $media.addEventListener("playing", e => {
      $media.muted = !0, $media.pause();
    });else $media.muted = !0, $media.addEventListener("playing", e => {
      $media.muted = !0;
    });
    try {
      var audioCtx = STATES.currentStream.audioContext,
        source = audioCtx.createMediaStreamSource(audioStream),
        gainNode = audioCtx.createGain();
      source.connect(gainNode).connect(audioCtx.destination);
    } catch (e) {
      BxLogger.error("setupGainNode", e), STATES.currentStream.audioGainNode = null;
    }
  },
  handleControllerShortcut: ControllerShortcut.handle,
  resetControllerShortcut: ControllerShortcut.reset,
  overrideSettings: {
    Tv_settings: {
      hasCompletedOnboarding: !0
    }
  },
  disableGamepadPolling: !1,
  backButtonPressed: () => {
    var navigationDialogManager = NavigationDialogManager.getInstance();
    if (navigationDialogManager.isShowing()) return navigationDialogManager.hide(), !0;
    var dict = {
      bubbles: !0,
      cancelable: !0,
      key: "XF86Back",
      code: "XF86Back",
      keyCode: 4,
      which: 4
    };
    return document.body.dispatchEvent(new KeyboardEvent("keydown", dict)), document.body.dispatchEvent(new KeyboardEvent("keyup", dict)), !1;
  },
  GameSlugRegexes: [/[;,/?:@&=+_`~$%#^*()!^â„¢\xae\xa9]/g, / {2,}/g, / /g],
  toggleLocalCoOp(enable) {},
  beforePageLoad: page => {
    BxLogger.info("beforePageLoad", page), Patcher.patchPage(page);
  },
  localCoOpManager: LocalCoOpManager.getInstance(),
  reactCreateElement: function reactCreateElement() {},
  reactUseEffect: function reactUseEffect() {},
  createReactLocalCoOpIcon: attrs => {
    var reactCE = window.BX_EXPOSED.reactCreateElement;
    return reactCE("svg", _objectSpread({
      xmlns: "http://www.w3.org/2000/svg",
      width: "1em",
      height: "1em",
      viewBox: "0 0 32 32",
      "fill-rule": "evenodd",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }, attrs), reactCE("g", null, reactCE("path", {
      d: "M24.272 11.165h-3.294l-3.14 3.564c-.391.391-.922.611-1.476.611a2.1 2.1 0 0 1-2.087-2.088 2.09 2.09 0 0 1 .031-.362l1.22-6.274a3.89 3.89 0 0 1 3.81-3.206h6.57c1.834 0 3.439 1.573 3.833 3.295l1.205 6.185a2.09 2.09 0 0 1 .031.362 2.1 2.1 0 0 1-2.087 2.088c-.554 0-1.085-.22-1.476-.611l-3.14-3.564",
      fill: "none",
      stroke: "#fff",
      "stroke-width": "2"
    }), reactCE("circle", {
      cx: "22.625",
      cy: "5.874",
      r: ".879"
    }), reactCE("path", {
      d: "M11.022 24.415H7.728l-3.14 3.564c-.391.391-.922.611-1.476.611a2.1 2.1 0 0 1-2.087-2.088 2.09 2.09 0 0 1 .031-.362l1.22-6.274a3.89 3.89 0 0 1 3.81-3.206h6.57c1.834 0 3.439 1.573 3.833 3.295l1.205 6.185a2.09 2.09 0 0 1 .031.362 2.1 2.1 0 0 1-2.087 2.088c-.554 0-1.085-.22-1.476-.611l-3.14-3.564",
      fill: "none",
      stroke: "#fff",
      "stroke-width": "2"
    }), reactCE("circle", {
      cx: "9.375",
      cy: "19.124",
      r: ".879"
    })));
  },
  hasCustomTouchControl: TouchController.hasCustomControl,
  hasCustomNativeMkb: productId => {
    var _BX_FLAGS$ForceNative2;
    return (_BX_FLAGS$ForceNative2 = BX_FLAGS.ForceNativeMkbTitles) === null || _BX_FLAGS$ForceNative2 === void 0 ? void 0 : _BX_FLAGS$ForceNative2.includes(productId);
  }
};
class XhomeInterceptor {
  static handleLogin(request) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee57() {
      var obj, _t21;
      return _regenerator().w(function (_context57) {
        while (1) switch (_context57.p = _context57.n) {
          case 0:
            _context57.p = 0;
            _context57.n = 1;
            return request.clone().json();
          case 1:
            obj = _context57.v;
            obj.offeringId = "xhome", request = new Request("https://xhome.gssv-play-prod.xboxlive.com/v2/login/user", {
              method: "POST",
              body: JSON.stringify(obj),
              headers: {
                "Content-Type": "application/json"
              }
            });
            _context57.n = 3;
            break;
          case 2:
            _context57.p = 2;
            _t21 = _context57.v;
            alert(_t21), console.log(_t21);
          case 3:
            return _context57.a(2, NATIVE_FETCH(request));
        }
      }, _callee57, null, [[0, 2]]);
    }))();
  }
  static handleConfiguration(request) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee58() {
      var response, obj, serverDetails, pairs, _i0, _pairs2, pair, _pair, keyAddr, keyPort, port, ports;
      return _regenerator().w(function (_context58) {
        while (1) switch (_context58.n) {
          case 0:
            BxEventBus.Stream.emit("state.starting", {});
            _context58.n = 1;
            return NATIVE_FETCH(request);
          case 1:
            response = _context58.v;
            _context58.n = 2;
            return response.clone().json();
          case 2:
            obj = _context58.v;
            serverDetails = obj.serverDetails;
            pairs = [["ipAddress", "port"], ["ipV4Address", "ipV4Port"], ["ipV6Address", "ipV6Port"]];
            XhomeInterceptor.consoleAddrs = {};
            for (_i0 = 0, _pairs2 = pairs; _i0 < _pairs2.length; _i0++) {
              pair = _pairs2[_i0];
              _pair = _slicedToArray(pair, 2), keyAddr = _pair[0], keyPort = _pair[1];
              if (keyAddr && keyPort && serverDetails[keyAddr]) {
                port = serverDetails[keyPort], ports = new Set();
                port && ports.add(port), ports.add(9002), XhomeInterceptor.consoleAddrs[serverDetails[keyAddr]] = Array.from(ports);
              }
            }
            return _context58.a(2, (response.json = () => Promise.resolve(obj), response.text = () => Promise.resolve(JSON.stringify(obj)), response));
        }
      }, _callee58);
    }))();
  }
  static handleInputConfigs(request, opts) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee59() {
      var response, obj, xboxTitleId, inputConfigs, hasTouchSupport, supportedInputTypes;
      return _regenerator().w(function (_context59) {
        while (1) switch (_context59.n) {
          case 0:
            _context59.n = 1;
            return NATIVE_FETCH(request);
          case 1:
            response = _context59.v;
            if (!(getGlobalPref("touchController.mode") !== "all")) {
              _context59.n = 2;
              break;
            }
            return _context59.a(2, response);
          case 2:
            _context59.n = 3;
            return response.clone().json();
          case 3:
            obj = _context59.v;
            xboxTitleId = JSON.parse(opts.body).titleIds[0];
            TouchController.setXboxTitleId(xboxTitleId);
            inputConfigs = obj[0], hasTouchSupport = inputConfigs.supportedTabs.length > 0;
            if (!hasTouchSupport) {
              supportedInputTypes = inputConfigs.supportedInputTypes;
              hasTouchSupport = supportedInputTypes.includes("NativeTouch") || supportedInputTypes.includes("CustomTouchOverlay");
            }
            if (hasTouchSupport) TouchController.disable(), BxEvent.dispatch(window, BxEvent.CUSTOM_TOUCH_LAYOUTS_LOADED, {
              data: null
            });else TouchController.enable(), TouchController.requestCustomLayouts();
            return _context59.a(2, (response.json = () => Promise.resolve(obj), response.text = () => Promise.resolve(JSON.stringify(obj)), response));
        }
      }, _callee59);
    }))();
  }
  static handleTitles(request) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee60() {
      var clone, headers, _iterator34, _step34, pair, index, _t22, _t23, _t24, _t25, _t26, _t27;
      return _regenerator().w(function (_context60) {
        while (1) switch (_context60.n) {
          case 0:
            clone = request.clone(), headers = {};
            _iterator34 = _createForOfIteratorHelper(clone.headers.entries());
            try {
              for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
                pair = _step34.value;
                headers[pair[0]] = pair[1];
              }
            } catch (err) {
              _iterator34.e(err);
            } finally {
              _iterator34.f();
            }
            index = request.url.indexOf(".xboxlive.com");
            _t22 = Request;
            _t23 = "https://wus.core.gssv-play-prod" + request.url.substring(index);
            _t24 = clone.method;
            _context60.n = 1;
            return clone.text();
          case 1:
            _t25 = _context60.v;
            _t26 = headers;
            _t27 = {
              method: _t24,
              body: _t25,
              headers: _t26
            };
            request = new _t22(_t23, _t27);
            return _context60.a(2, NATIVE_FETCH(request));
        }
      }, _callee60);
    }))();
  }
  static handlePlay(request) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee61() {
      var body, newRequest;
      return _regenerator().w(function (_context61) {
        while (1) switch (_context61.n) {
          case 0:
            BxEventBus.Stream.emit("state.loading", {});
            _context61.n = 1;
            return request.clone().json();
          case 1:
            body = _context61.v;
            newRequest = new Request(request, {
              body: JSON.stringify(body)
            });
            return _context61.a(2, NATIVE_FETCH(newRequest));
        }
      }, _callee61);
    }))();
  }
  static handle(request) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee62() {
      var clone, headers, _iterator35, _step35, pair, osName, opts, url, _t28;
      return _regenerator().w(function (_context62) {
        while (1) switch (_context62.n) {
          case 0:
            TouchController.disable();
            clone = request.clone(), headers = {};
            _iterator35 = _createForOfIteratorHelper(clone.headers.entries());
            try {
              for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
                pair = _step35.value;
                headers[pair[0]] = pair[1];
              }
            } catch (err) {
              _iterator35.e(err);
            } finally {
              _iterator35.f();
            }
            osName = getOsNameFromResolution(getGlobalPref("xhome.video.resolution"));
            headers["x-ms-device-info"] = JSON.stringify(generateMsDeviceInfo(osName));
            opts = {
              method: clone.method,
              headers
            };
            if (!(clone.method === "POST")) {
              _context62.n = 2;
              break;
            }
            _t28 = opts;
            _context62.n = 1;
            return clone.text();
          case 1:
            _t28.body = _context62.v;
          case 2:
            url = request.url;
            if (!(request = new Request(url, opts), url.includes("/configuration"))) {
              _context62.n = 3;
              break;
            }
            return _context62.a(2, XhomeInterceptor.handleConfiguration(request));
          case 3:
            if (!url.endsWith("/sessions/home/play")) {
              _context62.n = 4;
              break;
            }
            return _context62.a(2, XhomeInterceptor.handlePlay(request));
          case 4:
            if (!url.includes("inputconfigs")) {
              _context62.n = 5;
              break;
            }
            return _context62.a(2, XhomeInterceptor.handleInputConfigs(request, opts));
          case 5:
            if (!url.includes("/login/user")) {
              _context62.n = 6;
              break;
            }
            return _context62.a(2, XhomeInterceptor.handleLogin(request));
          case 6:
            if (!url.endsWith("/titles")) {
              _context62.n = 7;
              break;
            }
            return _context62.a(2, XhomeInterceptor.handleTitles(request));
          case 7:
            if (!(url && url.endsWith("/ice") && url.includes("/sessions/") && request.method === "GET")) {
              _context62.n = 8;
              break;
            }
            return _context62.a(2, patchIceCandidates(request, XhomeInterceptor.consoleAddrs));
          case 8:
            _context62.n = 9;
            return NATIVE_FETCH(request);
          case 9:
            return _context62.a(2, _context62.v);
        }
      }, _callee62);
    }))();
  }
}
_defineProperty(XhomeInterceptor, "consoleAddrs", {});
function getPreferredServerRegion() {
  var shortName = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
  var preferredRegion = getGlobalPref("server.region"),
    serverRegions = STATES.serverRegions;
  if (preferredRegion in serverRegions) if (shortName && serverRegions[preferredRegion].shortName) return serverRegions[preferredRegion].shortName;else return preferredRegion;
  for (var regionName in serverRegions) {
    var region = serverRegions[regionName];
    if (!region.isDefault) continue;
    if (shortName && region.shortName) return region.shortName;else return regionName;
  }
  return null;
}
class LoadingScreen {
  static secondsToString(seconds) {
    var m = Math.floor(seconds / 60),
      s = Math.floor(seconds % 60),
      mDisplay = m > 0 ? `${m}m` : "",
      sDisplay = `${s}s`.padStart(s >= 0 ? 3 : 4, "0");
    return mDisplay + sDisplay;
  }
  static setup() {
    var titleInfo = STATES.currentStream.titleInfo;
    if (!titleInfo) return;
    if (!LoadingScreen.$bgStyle) {
      var $bgStyle = CE("style");
      document.documentElement.appendChild($bgStyle), LoadingScreen.$bgStyle = $bgStyle;
    }
    if (titleInfo.productInfo) LoadingScreen.setBackground(titleInfo.productInfo.heroImageUrl || titleInfo.productInfo.titledHeroImageUrl || titleInfo.productInfo.tileImageUrl);
    if (getGlobalPref("loadingScreen.rocket") === "hide") LoadingScreen.hideRocket();
  }
  static hideRocket() {
    var $bgStyle = LoadingScreen.$bgStyle;
    $bgStyle.textContent += "#game-stream div[class*=RocketAnimation-module__container] > svg{display:none}#game-stream video[class*=RocketAnimationVideo-module__video]{display:none}";
  }
  static setBackground(imageUrl) {
    var $bgStyle = LoadingScreen.$bgStyle;
    imageUrl = imageUrl + "?w=1920";
    var imageQuality = getGlobalPref("ui.imageQuality");
    if (imageQuality !== 90) imageUrl += "&q=" + imageQuality;
    $bgStyle.textContent += '#game-stream{background-color:transparent !important;background-position:center center !important;background-repeat:no-repeat !important;background-size:cover !important}#game-stream rect[width="800"]{transition:opacity .3s ease-in-out !important}' + `#game-stream {background-image: linear-gradient(#00000033, #000000e6), url(${imageUrl}) !important;}`;
    var bg = new Image();
    bg.onload = e => {
      $bgStyle.textContent += '#game-stream rect[width="800"]{opacity:0 !important}';
    }, bg.src = imageUrl;
  }
  static setupWaitTime(waitTime) {
    if (getGlobalPref("loadingScreen.rocket") === "hide-queue") LoadingScreen.hideRocket();
    var secondsLeft = waitTime,
      $countDown,
      $estimated;
    LoadingScreen.orgWebTitle = document.title;
    var endDate = new Date(),
      timeZoneOffsetSeconds = endDate.getTimezoneOffset() * 60;
    endDate.setSeconds(endDate.getSeconds() + waitTime - timeZoneOffsetSeconds);
    var endDateStr = endDate.toISOString().slice(0, 19);
    endDateStr = endDateStr.substring(0, 10) + " " + endDateStr.substring(11, 19), endDateStr += ` (${LoadingScreen.secondsToString(waitTime)})`;
    var $waitTimeBox = LoadingScreen.$waitTimeBox;
    if (!$waitTimeBox) $waitTimeBox = CE("div", {
      class: "bx-wait-time-box"
    }, CE("label", !1, t("server")), CE("span", !1, getPreferredServerRegion()), CE("label", !1, t("wait-time-estimated")), $estimated = CE("span", {}), CE("label", !1, t("wait-time-countdown")), $countDown = CE("span", {})), document.documentElement.appendChild($waitTimeBox), LoadingScreen.$waitTimeBox = $waitTimeBox;else $waitTimeBox.classList.remove("bx-gone"), $estimated = $waitTimeBox.querySelector(".bx-wait-time-estimated"), $countDown = $waitTimeBox.querySelector(".bx-wait-time-countdown");
    $estimated.textContent = endDateStr, $countDown.textContent = LoadingScreen.secondsToString(secondsLeft), document.title = `[${$countDown.textContent}] ${LoadingScreen.orgWebTitle}`, LoadingScreen.waitTimeInterval = window.setInterval(() => {
      if (secondsLeft--, $countDown.textContent = LoadingScreen.secondsToString(secondsLeft), document.title = `[${$countDown.textContent}] ${LoadingScreen.orgWebTitle}`, secondsLeft <= 0) LoadingScreen.waitTimeInterval && clearInterval(LoadingScreen.waitTimeInterval), LoadingScreen.waitTimeInterval = null;
    }, 1000);
  }
  static hide() {
    if (LoadingScreen.orgWebTitle && (document.title = LoadingScreen.orgWebTitle), LoadingScreen.$waitTimeBox && LoadingScreen.$waitTimeBox.classList.add("bx-gone"), getGlobalPref("loadingScreen.gameArt.show") && LoadingScreen.$bgStyle) {
      var $rocketBg = document.querySelector('#game-stream rect[width="800"]');
      $rocketBg && $rocketBg.addEventListener("transitionend", e => {
        LoadingScreen.$bgStyle.textContent += "#game-stream{background:#000 !important}";
      }), LoadingScreen.$bgStyle.textContent += '#game-stream rect[width="800"]{opacity:1 !important}';
    }
    setTimeout(LoadingScreen.reset, 2000);
  }
  static reset() {
    LoadingScreen.$bgStyle && (LoadingScreen.$bgStyle.textContent = ""), LoadingScreen.$waitTimeBox && LoadingScreen.$waitTimeBox.classList.add("bx-gone"), LoadingScreen.waitTimeInterval && clearInterval(LoadingScreen.waitTimeInterval), LoadingScreen.waitTimeInterval = null;
  }
}
_defineProperty(LoadingScreen, "$bgStyle", void 0);
_defineProperty(LoadingScreen, "$waitTimeBox", void 0);
_defineProperty(LoadingScreen, "waitTimeInterval", null);
_defineProperty(LoadingScreen, "orgWebTitle", void 0);
function localRedirect(path) {
  var url = window.location.href.substring(0, 31) + path,
    $pageContent = document.getElementById("PageContent");
  if (!$pageContent) return;
  var $anchor = CE("a", {
    href: url,
    class: "bx-hidden bx-offscreen"
  }, "");
  $anchor.addEventListener("click", e => {
    window.setTimeout(() => {
      $pageContent.removeChild($anchor);
    }, 1000);
  }), $pageContent.appendChild($anchor), $anchor.click();
}
window.localRedirect = localRedirect;
class HeaderSection {
  constructor() {
    _defineProperty(this, "LOG_TAG", "HeaderSection");
    _defineProperty(this, "$btnRemotePlay", void 0);
    _defineProperty(this, "$btnSettings", void 0);
    _defineProperty(this, "$buttonsWrapper", void 0);
    _defineProperty(this, "checkHeader", () => {
      var $header = document.querySelector("#gamepass-root header[class^=Header-module__header]");
      if (!$header) return;
      var $target = $header.querySelector("div[class*=EdgewaterHeader-module__rightSectionSpacing], div[class*=RemotePlayHeader-module__rightSectionSpacing]");
      if (!$target) $target = document.querySelector("div[class^=UnsupportedMarketPage-module__buttons]");
      if ($target !== null && $target !== void 0 && $target.appendChild(this.$buttonsWrapper), !STATES.isSignedIn) BxEventBus.Script.emit("xcloud.server", {
        status: "signed-out"
      });
    });
    BxLogger.info(this.LOG_TAG, "constructor()"), this.$btnRemotePlay = createButton({
      classes: ["bx-header-remote-play-button", "bx-gone"],
      icon: BxIcon.REMOTE_PLAY,
      title: t("remote-play"),
      style: 8 | 64 | 2048,
      onClick: e => {
        var _RemotePlayManager$ge;
        return (_RemotePlayManager$ge = RemotePlayManager.getInstance()) === null || _RemotePlayManager$ge === void 0 ? void 0 : _RemotePlayManager$ge.togglePopup();
      }
    });
    var $btnSettings = this.$btnSettings = createButton({
      classes: ["bx-header-settings-button", "bx-gone"],
      label: t("better-xcloud"),
      style: 16 | 32 | 64 | 256,
      onClick: e => SettingsDialog.getInstance().show()
    });
    this.$buttonsWrapper = CE("div", !1, !getGlobalPref("block.features").includes("remote-play") ? this.$btnRemotePlay : null, this.$btnSettings), BxEventBus.Script.on("xcloud.server", _ref9 => {
      var status = _ref9.status;
      if (status === "ready") {
        STATES.isSignedIn = !0, $btnSettings.querySelector("span").textContent = getPreferredServerRegion(!0) || t("better-xcloud");
        var PREF_LATEST_VERSION = getGlobalPref("version.latest");
        if (!SCRIPT_VERSION.includes("beta") && PREF_LATEST_VERSION && PREF_LATEST_VERSION !== SCRIPT_VERSION) $btnSettings.setAttribute("data-update-available", "true");
      } else if (status === "error") Toast.show(t("server-list-error"), "âŒ", {
        instant: !0
      });else if (status === "unavailable") {
        if (STATES.supportedRegion = !1, document.querySelector("div[class^=UnsupportedMarketPage-module__container]")) SettingsDialog.getInstance().show();
      }
      $btnSettings.classList.remove("bx-gone");
    });
  }
  showRemotePlayButton() {
    var _this$$btnRemotePlay;
    (_this$$btnRemotePlay = this.$btnRemotePlay) === null || _this$$btnRemotePlay === void 0 || _this$$btnRemotePlay.classList.remove("bx-gone");
  }
}
_HeaderSection = HeaderSection;
_defineProperty(HeaderSection, "instance", void 0);
_defineProperty(HeaderSection, "getInstance", () => {
  var _HeaderSection$instan;
  return (_HeaderSection$instan = _HeaderSection.instance) !== null && _HeaderSection$instan !== void 0 ? _HeaderSection$instan : _HeaderSection.instance = new _HeaderSection();
});
class RemotePlayDialog extends NavigationDialog {
  constructor() {
    super();
    _defineProperty(this, "LOG_TAG", "RemotePlayNavigationDialog");
    _defineProperty(this, "STATE_LABELS", {
      On: t("powered-on"),
      Off: t("powered-off"),
      ConnectedStandby: t("standby"),
      Unknown: t("unknown")
    });
    _defineProperty(this, "$container", void 0);
    BxLogger.info(this.LOG_TAG, "constructor()"), this.setupDialog();
  }
  setupDialog() {
    var _this40 = this;
    var $fragment = CE("div", {
        class: "bx-centered-dialog"
      }, CE("div", {
        class: "bx-dialog-title"
      }, CE("p", !1, t("remote-play")))),
      $settingNote = CE("p", {}),
      currentResolution = getGlobalPref("xhome.video.resolution"),
      $resolutions = CE("select", !1, CE("option", {
        value: "720p"
      }, "720p"), CE("option", {
        value: "1080p"
      }, "1080p"), CE("option", {
        value: "1080p-hq"
      }, "1080p (HQ)"));
    $resolutions = BxSelectElement.create($resolutions), $resolutions.addEventListener("input", e => {
      var value = e.target.value;
      $settingNote.textContent = `âœ… ${t("xbox-360-games")} ${value === "1080p-hq" ? "âŒ" : "âœ…"} ${t("xbox-apps")}`, setGlobalPref("xhome.video.resolution", value, "ui");
    }), $resolutions.value = currentResolution, BxEvent.dispatch($resolutions, "input", {
      manualTrigger: !0
    });
    var $qualitySettings = CE("div", {
      class: "bx-remote-play-settings"
    }, CE("div", !1, CE("label", !1, t("target-resolution"), $settingNote), $resolutions), CE("div", !1, CE("label", {
      for: `bx_setting_${escapeCssSelector("xhome.ipv6.prefer")}`
    }, t("prefer-ipv6-server")), SettingElement.fromPref("xhome.ipv6.prefer")));
    $fragment.appendChild($qualitySettings);
    var manager = RemotePlayManager.getInstance(),
      consoles = manager.getConsoles(),
      createConsoleShortcut = e => {
        var _e$target$dataset = e.target.dataset,
          serverId = _e$target$dataset.serverId,
          deviceName = _e$target$dataset.deviceName,
          optionsJson = JSON.stringify({
            resolution: getGlobalPref("xhome.video.resolution")
          });
        AppInterface === null || AppInterface === void 0 || AppInterface.createConsoleShortcut(serverId, deviceName, optionsJson);
      };
    var _iterator36 = _createForOfIteratorHelper(consoles),
      _step36;
    try {
      var _loop4 = function _loop4() {
        var con = _step36.value;
        var $connect,
          $child = CE("div", {
            class: "bx-remote-play-device-wrapper"
          }, CE("div", {
            class: "bx-remote-play-device-info"
          }, CE("div", !1, CE("span", {
            class: "bx-remote-play-device-name"
          }, con.deviceName), CE("span", {
            class: "bx-remote-play-console-type"
          }, con.consoleType.replace("Xbox", ""))), CE("div", {
            class: "bx-remote-play-power-state"
          }, _this40.STATE_LABELS[con.powerState])), AppInterface ? createButton({
            attributes: {
              "data-server-id": con.serverId,
              "data-device-name": con.deviceName
            },
            icon: BxIcon.CREATE_SHORTCUT,
            style: 8 | 64,
            title: t("create-shortcut"),
            onClick: createConsoleShortcut
          }) : null, $connect = createButton({
            classes: ["bx-remote-play-connect-button"],
            label: t("console-connect"),
            style: 1 | 64,
            onClick: e => manager.play(con.serverId)
          }));
        setNearby($child, {
          orientation: "horizontal",
          focus: $connect
        }), $fragment.appendChild($child);
      };
      for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
        _loop4();
      }
    } catch (err) {
      _iterator36.e(err);
    } finally {
      _iterator36.f();
    }
    $fragment.appendChild(CE("div", {
      class: "bx-remote-play-buttons",
      _nearby: {
        orientation: "horizontal"
      }
    }, createButton({
      icon: BxIcon.QUESTION,
      style: 8 | 64,
      url: "https://better-xcloud.github.io/remote-play",
      label: t("help")
    }), createButton({
      style: 8 | 64,
      label: t("close"),
      onClick: e => this.hide()
    }))), this.$container = $fragment;
  }
  getDialog() {
    return this;
  }
  getContent() {
    return this.$container;
  }
  focusIfNeeded() {
    var $btnConnect = this.$container.querySelector(".bx-remote-play-device-wrapper button:last-of-type");
    $btnConnect && $btnConnect.focus();
  }
}
_RemotePlayDialog = RemotePlayDialog;
_defineProperty(RemotePlayDialog, "instance", void 0);
_defineProperty(RemotePlayDialog, "getInstance", () => {
  var _RemotePlayDialog$ins;
  return (_RemotePlayDialog$ins = _RemotePlayDialog.instance) !== null && _RemotePlayDialog$ins !== void 0 ? _RemotePlayDialog$ins : _RemotePlayDialog.instance = new _RemotePlayDialog();
});
class RemotePlayManager {
  static getInstance() {
    if (typeof RemotePlayManager.instance === "undefined") if (!getGlobalPref("block.features").includes("remote-play")) RemotePlayManager.instance = new RemotePlayManager();else RemotePlayManager.instance = null;
    return RemotePlayManager.instance;
  }
  constructor() {
    _defineProperty(this, "LOG_TAG", "RemotePlayManager");
    _defineProperty(this, "isInitialized", !1);
    _defineProperty(this, "XCLOUD_TOKEN", void 0);
    _defineProperty(this, "XHOME_TOKEN", void 0);
    _defineProperty(this, "consoles", void 0);
    _defineProperty(this, "regions", []);
    BxLogger.info(this.LOG_TAG, "constructor()");
  }
  initialize() {
    if (this.isInitialized) return;
    this.isInitialized = !0, this.requestXhomeToken(() => {
      this.getConsolesList(() => {
        BxLogger.info(this.LOG_TAG, "Consoles", this.consoles), STATES.supportedRegion && HeaderSection.getInstance().showRemotePlayButton(), BxEvent.dispatch(window, BxEvent.REMOTE_PLAY_READY);
      });
    });
  }
  getXcloudToken() {
    return this.XCLOUD_TOKEN;
  }
  setXcloudToken(token) {
    this.XCLOUD_TOKEN = token;
  }
  getXhomeToken() {
    return this.XHOME_TOKEN;
  }
  getConsoles() {
    return this.consoles;
  }
  requestXhomeToken(callback) {
    if (this.XHOME_TOKEN) {
      callback();
      return;
    }
    var GSSV_TOKEN;
    try {
      GSSV_TOKEN = JSON.parse(localStorage.getItem("xboxcom_xbl_user_info")).tokens["http://gssv.xboxlive.com/"].token;
    } catch (e) {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (!key.startsWith("Auth.User.")) continue;
        var json = JSON.parse(localStorage.getItem(key));
        var _iterator37 = _createForOfIteratorHelper(json.tokens),
          _step37;
        try {
          for (_iterator37.s(); !(_step37 = _iterator37.n()).done;) {
            var token = _step37.value;
            if (!token.relyingParty.includes("gssv.xboxlive.com")) continue;
            GSSV_TOKEN = token.tokenData.token;
            break;
          }
        } catch (err) {
          _iterator37.e(err);
        } finally {
          _iterator37.f();
        }
        break;
      }
    }
    var request = new Request("https://xhome.gssv-play-prod.xboxlive.com/v2/login/user", {
      method: "POST",
      body: JSON.stringify({
        offeringId: "xhome",
        token: GSSV_TOKEN
      }),
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      }
    });
    fetch(request).then(resp => resp.json()).then(json => {
      this.regions = json.offeringSettings.regions, this.XHOME_TOKEN = json.gsToken, callback();
    });
  }
  getConsolesList(callback) {
    var _this41 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee63() {
      var options, _iterator38, _step38, region, request, json, _t29, _t30;
      return _regenerator().w(function (_context63) {
        while (1) switch (_context63.p = _context63.n) {
          case 0:
            if (!_this41.consoles) {
              _context63.n = 1;
              break;
            }
            callback();
            return _context63.a(2);
          case 1:
            options = {
              method: "GET",
              headers: {
                Authorization: `Bearer ${_this41.XHOME_TOKEN}`
              }
            };
            _this41.regions.sort((a, b) => {
              return a.isDefault ? -1 : 0;
            });
            _iterator38 = _createForOfIteratorHelper(_this41.regions);
            _context63.p = 2;
            _iterator38.s();
          case 3:
            if ((_step38 = _iterator38.n()).done) {
              _context63.n = 10;
              break;
            }
            region = _step38.value;
            _context63.p = 4;
            request = new Request(`${region.baseUri}/v6/servers/home?mr=50`, options);
            _context63.n = 5;
            return fetch(request);
          case 5:
            _context63.n = 6;
            return _context63.v.json();
          case 6:
            json = _context63.v;
            if (!(json.results.length === 0)) {
              _context63.n = 7;
              break;
            }
            return _context63.a(3, 9);
          case 7:
            _this41.consoles = json.results, STATES.remotePlay.server = region.baseUri;
            return _context63.a(3, 10);
          case 8:
            _context63.p = 8;
            _t29 = _context63.v;
          case 9:
            _context63.n = 3;
            break;
          case 10:
            _context63.n = 12;
            break;
          case 11:
            _context63.p = 11;
            _t30 = _context63.v;
            _iterator38.e(_t30);
          case 12:
            _context63.p = 12;
            _iterator38.f();
            return _context63.f(12);
          case 13:
            if (!STATES.remotePlay.server) _this41.consoles = [];
            callback();
          case 14:
            return _context63.a(2);
        }
      }, _callee63, null, [[4, 8], [2, 11, 12, 13]]);
    }))();
  }
  play(serverId, resolution) {
    if (resolution) setGlobalPref("xhome.video.resolution", resolution, "ui");
    localRedirect("/consoles/launch/" + serverId);
  }
  togglePopup() {
    var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
    if (!this.isReady()) {
      Toast.show(t("getting-consoles-list"));
      return;
    }
    if (this.consoles.length === 0) {
      Toast.show(t("no-consoles-found"), "", {
        instant: !0
      });
      return;
    }
    RemotePlayDialog.getInstance().show();
  }
  isReady() {
    return this.consoles !== null;
  }
}
_defineProperty(RemotePlayManager, "instance", void 0);
class GuideMenu {
  constructor() {
    _defineProperty(this, "$renderedButtons", void 0);
  }
  closeGuideMenu() {
    if (window.BX_EXPOSED.dialogRoutes) {
      window.BX_EXPOSED.dialogRoutes.closeAll();
      return;
    }
    var $btnClose = document.querySelector("#gamepass-dialog-root button[class^=Header-module__closeButton]");
    $btnClose && $btnClose.click();
  }
  renderButtons() {
    if (this.$renderedButtons) return this.$renderedButtons;
    var buttons = {
        scriptSettings: createButton({
          label: t("better-xcloud"),
          icon: BxIcon.BETTER_XCLOUD,
          style: 128 | 64 | 1,
          onClick: () => {
            BxEventBus.Script.once("dialog.dismissed", () => {
              setTimeout(() => SettingsDialog.getInstance().show(), 50);
            }), this.closeGuideMenu();
          }
        }),
        closeApp: AppInterface && createButton({
          icon: BxIcon.POWER,
          label: t("close-app"),
          title: t("close-app"),
          style: 128 | 64 | 4,
          onClick: e => {
            AppInterface.closeApp();
          },
          attributes: {
            "data-state": "normal"
          }
        }),
        reloadPage: createButton({
          icon: BxIcon.REFRESH,
          label: t("reload-page"),
          title: t("reload-page"),
          style: 128 | 64,
          onClick: () => {
            if (this.closeGuideMenu(), STATES.isPlaying) confirm(t("confirm-reload-stream")) && window.location.reload();else window.location.reload();
          }
        }),
        backToHome: createButton({
          icon: BxIcon.HOME,
          label: t("back-to-home"),
          title: t("back-to-home"),
          style: 128 | 64,
          onClick: () => {
            this.closeGuideMenu(), confirm(t("back-to-home-confirm")) && (window.location.href = window.location.href.substring(0, 31));
          },
          attributes: {
            "data-state": "playing"
          }
        })
      },
      buttonsLayout = [buttons.scriptSettings, [buttons.backToHome, buttons.reloadPage, buttons.closeApp]],
      $div = CE("div", {
        class: "bx-guide-home-buttons"
      });
    if (STATES.userAgent.isTv || getGlobalPref("ui.layout") === "tv") document.body.dataset.bxMediaType = "tv";
    for (var _i1 = 0, _buttonsLayout = buttonsLayout; _i1 < _buttonsLayout.length; _i1++) {
      var $button = _buttonsLayout[_i1];
      if (!$button) continue;
      if ($button instanceof HTMLElement) $div.appendChild($button);else if (Array.isArray($button)) {
        var $wrapper = CE("div", {});
        var _iterator39 = _createForOfIteratorHelper($button),
          _step39;
        try {
          for (_iterator39.s(); !(_step39 = _iterator39.n()).done;) {
            var $child = _step39.value;
            $child && $wrapper.appendChild($child);
          }
        } catch (err) {
          _iterator39.e(err);
        } finally {
          _iterator39.f();
        }
        $div.appendChild($wrapper);
      }
    }
    return this.$renderedButtons = $div, $div;
  }
  injectHome($root) {
    var isPlaying = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    var $buttons = this.renderButtons();
    if ($root.contains($buttons)) return;
    var $target = null;
    if (isPlaying) {
      $target = $root.querySelector("a[class*=QuitGameButton]");
      var $btnXcloudHome = $root.querySelector("div[class^=HomeButtonWithDivider]");
      $btnXcloudHome && ($btnXcloudHome.style.display = "none");
    } else {
      var $dividers = $root.querySelectorAll("div[class*=Divider-module__divider]");
      if ($dividers) $target = $dividers[$dividers.length - 1];
    }
    if (!$target) return !1;
    $buttons.dataset.isPlaying = isPlaying.toString(), $target.insertAdjacentElement("afterend", $buttons);
  }
}
_GuideMenu = GuideMenu;
_defineProperty(GuideMenu, "instance", void 0);
_defineProperty(GuideMenu, "getInstance", () => {
  var _GuideMenu$instance;
  return (_GuideMenu$instance = _GuideMenu.instance) !== null && _GuideMenu$instance !== void 0 ? _GuideMenu$instance : _GuideMenu.instance = new _GuideMenu();
});
class StreamBadges {
  constructor() {
    var _this42 = this;
    _defineProperty(this, "LOG_TAG", "StreamBadges");
    _defineProperty(this, "serverInfo", {});
    _defineProperty(this, "badges", {
      playtime: {
        name: t("playtime"),
        icon: BxIcon.PLAYTIME,
        color: "#ff004d"
      },
      battery: {
        name: t("battery"),
        icon: BxIcon.BATTERY,
        color: "#00b543"
      },
      download: {
        name: t("download"),
        icon: BxIcon.DOWNLOAD,
        color: "#29adff"
      },
      upload: {
        name: t("upload"),
        icon: BxIcon.UPLOAD,
        color: "#ff77a8"
      },
      server: {
        name: t("server"),
        icon: BxIcon.SERVER,
        color: "#ff6c24"
      },
      video: {
        name: t("video"),
        icon: BxIcon.DISPLAY,
        color: "#742f29"
      },
      audio: {
        name: t("audio"),
        icon: BxIcon.AUDIO,
        color: "#5f574f"
      }
    });
    _defineProperty(this, "$container", void 0);
    _defineProperty(this, "intervalId", void 0);
    _defineProperty(this, "REFRESH_INTERVAL", 3000);
    _defineProperty(this, "updateBadges", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee64() {
      var forceUpdate,
        statsCollector,
        play,
        batt,
        dl,
        ul,
        badges,
        name,
        value,
        $elm,
        _args64 = arguments,
        _t31,
        _t32;
      return _regenerator().w(function (_context64) {
        while (1) switch (_context64.n) {
          case 0:
            forceUpdate = _args64.length > 0 && _args64[0] !== undefined ? _args64[0] : !1;
            if (!(!_this42.$container || !forceUpdate && !_this42.$container.isConnected)) {
              _context64.n = 1;
              break;
            }
            _this42.stop();
            return _context64.a(2);
          case 1:
            statsCollector = StreamStatsCollector.getInstance();
            _context64.n = 2;
            return statsCollector.collect();
          case 2:
            play = statsCollector.getStat("play"), batt = statsCollector.getStat("batt"), dl = statsCollector.getStat("dl"), ul = statsCollector.getStat("ul"), badges = {
              download: dl.toString(),
              upload: ul.toString(),
              playtime: play.toString(),
              battery: batt.toString()
            };
            _t31 = _regeneratorKeys(badges);
          case 3:
            if ((_t32 = _t31()).done) {
              _context64.n = 6;
              break;
            }
            name = _t32.value;
            value = badges[name];
            if (!(value === null)) {
              _context64.n = 4;
              break;
            }
            return _context64.a(3, 3);
          case 4:
            $elm = _this42.badges[name].$element;
            if ($elm) {
              _context64.n = 5;
              break;
            }
            return _context64.a(3, 3);
          case 5:
            if ($elm.lastElementChild.textContent = value, name === "battery") if (batt.current === 100 && batt.start === 100) $elm.classList.add("bx-gone");else $elm.dataset.charging = batt.isCharging.toString(), $elm.classList.remove("bx-gone");
            _context64.n = 3;
            break;
          case 6:
            return _context64.a(2);
        }
      }, _callee64);
    })));
    BxLogger.info(this.LOG_TAG, "constructor()");
  }
  setRegion(region) {
    this.serverInfo.server = {
      region
    };
  }
  renderBadge(name, value) {
    var badgeInfo = this.badges[name],
      $badge;
    if (badgeInfo.$element) return $badge = badgeInfo.$element, $badge.lastElementChild.textContent = value, $badge;
    if ($badge = CE("div", {
      class: "bx-badge",
      title: badgeInfo.name
    }, CE("span", {
      class: "bx-badge-name"
    }, createSvgIcon(badgeInfo.icon)), CE("span", {
      class: "bx-badge-value",
      style: `background-color: ${badgeInfo.color}`
    }, value)), name === "battery") $badge.classList.add("bx-badge-battery");
    return this.badges[name].$element = $badge, $badge;
  }
  start() {
    var _this43 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee65() {
      return _regenerator().w(function (_context65) {
        while (1) switch (_context65.n) {
          case 0:
            _context65.n = 1;
            return _this43.updateBadges(!0);
          case 1:
            _this43.stop();
            _this43.intervalId = window.setInterval(_this43.updateBadges, _this43.REFRESH_INTERVAL);
          case 2:
            return _context65.a(2);
        }
      }, _callee65);
    }))();
  }
  stop() {
    this.intervalId && clearInterval(this.intervalId), this.intervalId = null;
  }
  destroy() {
    this.serverInfo = {}, delete this.$container;
  }
  render() {
    var _this44 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee66() {
      var _this44$badges$server;
      var batteryLevel, BADGES, $container, _i10, _BADGES, item2, $badge;
      return _regenerator().w(function (_context66) {
        while (1) switch (_context66.n) {
          case 0:
            if (!_this44.$container) {
              _context66.n = 1;
              break;
            }
            return _context66.a(2, (_this44.start(), _this44.$container));
          case 1:
            _context66.n = 2;
            return _this44.getServerStats();
          case 2:
            batteryLevel = "";
            if (STATES.browser.capabilities.batteryApi) batteryLevel = "100%";
            BADGES = [["playtime", "1m"], ["battery", batteryLevel], ["download", humanFileSize(0)], ["upload", humanFileSize(0)], (_this44$badges$server = _this44.badges.server.$element) !== null && _this44$badges$server !== void 0 ? _this44$badges$server : ["server", "?"], _this44.serverInfo.video ? _this44.badges.video.$element : ["video", "?"], _this44.serverInfo.audio ? _this44.badges.audio.$element : ["audio", "?"]], $container = CE("div", {
              class: "bx-badges"
            });
            _i10 = 0, _BADGES = BADGES;
          case 3:
            if (!(_i10 < _BADGES.length)) {
              _context66.n = 6;
              break;
            }
            item2 = _BADGES[_i10];
            if (item2) {
              _context66.n = 4;
              break;
            }
            return _context66.a(3, 5);
          case 4:
            $badge = void 0;
            if (!(item2 instanceof HTMLElement)) $badge = _this44.renderBadge(...item2);else $badge = item2;
            $container.appendChild($badge);
          case 5:
            _i10++;
            _context66.n = 3;
            break;
          case 6:
            _this44.$container = $container;
            _context66.n = 7;
            return _this44.start();
          case 7:
            return _context66.a(2, $container);
        }
      }, _callee66);
    }))();
  }
  getServerStats() {
    var _this45 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee67() {
      var stats, allVideoCodecs, videoCodecId, videoWidth, videoHeight, allAudioCodecs, audioCodecId, allCandidatePairs, allRemoteCandidates, candidatePairId, videoStat, video, _match2, text, profile, quality, audioStat, audio, bitrate, _text, _text2, isIpv6, server;
      return _regenerator().w(function (_context67) {
        while (1) switch (_context67.n) {
          case 0:
            _context67.n = 1;
            return STATES.currentStream.peerConnection.getStats();
          case 1:
            stats = _context67.v;
            allVideoCodecs = {};
            videoWidth = 0;
            videoHeight = 0;
            allAudioCodecs = {};
            allCandidatePairs = {};
            allRemoteCandidates = {};
            if (stats.forEach(stat => {
              if (stat.type === "codec") {
                var mimeType = stat.mimeType.split("/")[0];
                if (mimeType === "video") allVideoCodecs[stat.id] = stat;else if (mimeType === "audio") allAudioCodecs[stat.id] = stat;
              } else if (stat.type === "inbound-rtp" && stat.packetsReceived > 0) {
                if (stat.kind === "video") videoCodecId = stat.codecId, videoWidth = stat.frameWidth, videoHeight = stat.frameHeight;else if (stat.kind === "audio") audioCodecId = stat.codecId;
              } else if (stat.type === "transport" && stat.selectedCandidatePairId) candidatePairId = stat.selectedCandidatePairId;else if (stat.type === "candidate-pair") allCandidatePairs[stat.id] = stat.remoteCandidateId;else if (stat.type === "remote-candidate") allRemoteCandidates[stat.id] = stat.address;
            }), videoCodecId) {
              videoStat = allVideoCodecs[videoCodecId], video = {
                width: videoWidth,
                height: videoHeight,
                codec: videoStat.mimeType.substring(6)
              };
              if (video.codec === "H264") {
                _match2 = /profile-level-id=([0-9a-f]{6})/.exec(videoStat.sdpFmtpLine);
                _match2 && (video.profile = _match2[1]);
              }
              text = videoHeight + "p";
              if (text && (text += "/"), text += video.codec, video.profile) {
                profile = video.profile, quality = profile;
                if (profile.startsWith("4d")) quality = t("visual-quality-high");else if (profile.startsWith("42e")) quality = t("visual-quality-normal");else if (profile.startsWith("420")) quality = t("visual-quality-low");
                text += ` (${quality})`;
              }
              _this45.badges.video.$element = _this45.renderBadge("video", text), _this45.serverInfo.video = video;
            }
            if (audioCodecId) {
              audioStat = allAudioCodecs[audioCodecId], audio = {
                codec: audioStat.mimeType.substring(6),
                bitrate: audioStat.clockRate
              }, bitrate = audio.bitrate / 1000, _text = `${audio.codec} (${bitrate} kHz)`;
              _this45.badges.audio.$element = _this45.renderBadge("audio", _text), _this45.serverInfo.audio = audio;
            }
            if (candidatePairId) {
              BxLogger.info("candidate", candidatePairId, allCandidatePairs);
              _text2 = "", isIpv6 = allRemoteCandidates[allCandidatePairs[candidatePairId]].includes(":"), server = _this45.serverInfo.server;
              if (server && server.region) _text2 += server.region;
              _text2 += "@" + (isIpv6 ? "IPv6" : "IPv4"), _this45.badges.server.$element = _this45.renderBadge("server", _text2);
            }
          case 2:
            return _context67.a(2);
        }
      }, _callee67);
    }))();
  }
  static setupEvents() {}
}
_StreamBadges = StreamBadges;
_defineProperty(StreamBadges, "instance", void 0);
_defineProperty(StreamBadges, "getInstance", () => {
  var _StreamBadges$instanc;
  return (_StreamBadges$instanc = _StreamBadges.instance) !== null && _StreamBadges$instanc !== void 0 ? _StreamBadges$instanc : _StreamBadges.instance = new _StreamBadges();
});
class XcloudInterceptor {
  static handleLogin(request, init) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee68() {
      var _RemotePlayManager$ge2;
      var bypassServer, ip, response, obj, serverRegex, serverExtra, region, _iterator40, _step40, _region, regionName, shortName, _match3, preferredRegion, tmp, _t33;
      return _regenerator().w(function (_context68) {
        while (1) switch (_context68.p = _context68.n) {
          case 0:
            bypassServer = getGlobalPref("server.bypassRestriction");
            if (bypassServer !== "off") {
              ip = BypassServerIps[bypassServer];
              ip && request.headers.set("X-Forwarded-For", ip);
            }
            _context68.p = 1;
            _context68.n = 2;
            return NATIVE_FETCH(request, init);
          case 2:
            response = _context68.v;
            _context68.n = 4;
            break;
          case 3:
            _context68.p = 3;
            _t33 = _context68.v;
            BxEventBus.Script.emit("xcloud.server", {
              status: "error"
            });
            return _context68.a(2);
          case 4:
            if (!(response.status !== 200)) {
              _context68.n = 5;
              break;
            }
            return _context68.a(2, (BxEventBus.Script.emit("xcloud.server", {
              status: "unavailable"
            }), response));
          case 5:
            _context68.n = 6;
            return response.clone().json();
          case 6:
            obj = _context68.v;
            (_RemotePlayManager$ge2 = RemotePlayManager.getInstance()) === null || _RemotePlayManager$ge2 === void 0 || _RemotePlayManager$ge2.setXcloudToken(obj.gsToken);
            serverRegex = /\/\/(\w+)\./, serverExtra = XcloudInterceptor.SERVER_EXTRA_INFO;
            _iterator40 = _createForOfIteratorHelper(obj.offeringSettings.regions);
            try {
              for (_iterator40.s(); !(_step40 = _iterator40.n()).done;) {
                region = _step40.value;
                _region = region, regionName = _region.name, shortName = _region.name;
                if (region.isDefault) STATES.selectedRegion = Object.assign({}, region);
                _match3 = serverRegex.exec(region.baseUri);
                if (_match3) if (shortName = _match3[1], serverExtra[regionName]) shortName = serverExtra[regionName][0] + " " + shortName, region.contintent = serverExtra[regionName][1];else region.contintent = "other", BX_FLAGS.Debug && alert("New server: " + shortName);
                region.shortName = shortName.toUpperCase(), STATES.serverRegions[region.name] = Object.assign({}, region);
              }
            } catch (err) {
              _iterator40.e(err);
            } finally {
              _iterator40.f();
            }
            preferredRegion = getPreferredServerRegion();
            if (preferredRegion && preferredRegion in STATES.serverRegions) {
              tmp = Object.assign({}, STATES.serverRegions[preferredRegion]);
              tmp.isDefault = !0, obj.offeringSettings.regions = [tmp], STATES.selectedRegion = tmp;
            }
            return _context68.a(2, (STATES.gsToken = obj.gsToken, BxEventBus.Script.emit("xcloud.server", {
              status: "ready"
            }), response.json = () => Promise.resolve(obj), response));
        }
      }, _callee68, null, [[1, 3]]);
    }))();
  }
  static handlePlay(request, init) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee69() {
      var PREF_STREAM_TARGET_RESOLUTION, PREF_STREAM_PREFERRED_LOCALE, url, parsedUrl, badgeRegion, regionName, region, clone, body, headers, _iterator41, _step41, pair, osName, newRequest, _t34, _t35;
      return _regenerator().w(function (_context69) {
        while (1) switch (_context69.n) {
          case 0:
            BxEventBus.Stream.emit("state.loading", {});
            PREF_STREAM_TARGET_RESOLUTION = getGlobalPref("stream.video.resolution"), PREF_STREAM_PREFERRED_LOCALE = getGlobalPref("stream.locale"), url = typeof request === "string" ? request : request.url, parsedUrl = new URL(url), badgeRegion = parsedUrl.host.split(".", 1)[0];
            _t34 = _regeneratorKeys(STATES.serverRegions);
          case 1:
            if ((_t35 = _t34()).done) {
              _context69.n = 3;
              break;
            }
            regionName = _t35.value;
            region = STATES.serverRegions[regionName];
            if (!(region && parsedUrl.origin === region.baseUri)) {
              _context69.n = 2;
              break;
            }
            badgeRegion = regionName;
            return _context69.a(3, 3);
          case 2:
            _context69.n = 1;
            break;
          case 3:
            StreamBadges.getInstance().setRegion(badgeRegion);
            clone = request.clone();
            _context69.n = 4;
            return clone.json();
          case 4:
            body = _context69.v;
            headers = {};
            _iterator41 = _createForOfIteratorHelper(clone.headers.entries());
            try {
              for (_iterator41.s(); !(_step41 = _iterator41.n()).done;) {
                pair = _step41.value;
                headers[pair[0]] = pair[1];
              }
            } catch (err) {
              _iterator41.e(err);
            } finally {
              _iterator41.f();
            }
            if (PREF_STREAM_TARGET_RESOLUTION !== "auto") {
              osName = getOsNameFromResolution(PREF_STREAM_TARGET_RESOLUTION);
              headers["x-ms-device-info"] = JSON.stringify(generateMsDeviceInfo(osName)), body.settings.osName = osName;
            }
            if (PREF_STREAM_PREFERRED_LOCALE !== "default") body.settings.locale = PREF_STREAM_PREFERRED_LOCALE;
            newRequest = new Request(request, {
              body: JSON.stringify(body),
              headers
            });
            return _context69.a(2, NATIVE_FETCH(newRequest));
        }
      }, _callee69);
    }))();
  }
  static handleWaitTime(request, init) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee70() {
      var response, json;
      return _regenerator().w(function (_context70) {
        while (1) switch (_context70.n) {
          case 0:
            _context70.n = 1;
            return NATIVE_FETCH(request, init);
          case 1:
            response = _context70.v;
            if (!getGlobalPref("loadingScreen.waitTime.show")) {
              _context70.n = 3;
              break;
            }
            _context70.n = 2;
            return response.clone().json();
          case 2:
            json = _context70.v;
            if (json.estimatedAllocationTimeInSeconds > 0) LoadingScreen.setupWaitTime(json.estimatedTotalWaitTimeInSeconds);
          case 3:
            return _context70.a(2, response);
        }
      }, _callee70);
    }))();
  }
  static handleConfiguration(request, init) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee71() {
      var _STATES$currentStream7, _BX_FLAGS$ForceNative3;
      var response, text, obj, overrides, overrideMkb;
      return _regenerator().w(function (_context71) {
        while (1) switch (_context71.n) {
          case 0:
            if (!(request.method !== "GET")) {
              _context71.n = 1;
              break;
            }
            return _context71.a(2, NATIVE_FETCH(request, init));
          case 1:
            if (getGlobalPref("touchController.mode") === "all") if ((_STATES$currentStream7 = STATES.currentStream.titleInfo) !== null && _STATES$currentStream7 !== void 0 && _STATES$currentStream7.details.hasTouchSupport) TouchController.disable();else TouchController.enable();
            _context71.n = 2;
            return NATIVE_FETCH(request, init);
          case 2:
            response = _context71.v;
            _context71.n = 3;
            return response.clone().text();
          case 3:
            text = _context71.v;
            if (text.length) {
              _context71.n = 4;
              break;
            }
            return _context71.a(2, response);
          case 4:
            BxEventBus.Stream.emit("state.starting", {});
            obj = JSON.parse(text), overrides = JSON.parse(obj.clientStreamingConfigOverrides || "{}") || {};
            overrides.inputConfiguration = overrides.inputConfiguration || {}, overrides.inputConfiguration.enableVibration = !0;
            overrideMkb = null;
            if (getGlobalPref("nativeMkb.mode") === "on" || STATES.currentStream.titleInfo && (_BX_FLAGS$ForceNative3 = BX_FLAGS.ForceNativeMkbTitles) !== null && _BX_FLAGS$ForceNative3 !== void 0 && _BX_FLAGS$ForceNative3.includes(STATES.currentStream.titleInfo.details.productId)) overrideMkb = !0;
            if (getGlobalPref("nativeMkb.mode") === "off") overrideMkb = !1;
            if (overrideMkb !== null) overrides.inputConfiguration = Object.assign(overrides.inputConfiguration, {
              enableMouseInput: overrideMkb,
              enableKeyboardInput: overrideMkb
            });
            if (TouchController.isEnabled()) overrides.inputConfiguration.enableTouchInput = !0, overrides.inputConfiguration.maxTouchPoints = 10;
            if (getGlobalPref("audio.mic.onPlaying")) overrides.audioConfiguration = overrides.audioConfiguration || {}, overrides.audioConfiguration.enableMicrophone = !0;
            return _context71.a(2, (obj.clientStreamingConfigOverrides = JSON.stringify(overrides), response.json = () => Promise.resolve(obj), response.text = () => Promise.resolve(JSON.stringify(obj)), response));
        }
      }, _callee71);
    }))();
  }
  static handle(request, init) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee72() {
      var url;
      return _regenerator().w(function (_context72) {
        while (1) switch (_context72.n) {
          case 0:
            url = typeof request === "string" ? request : request.url;
            if (!url.endsWith("/v2/login/user")) {
              _context72.n = 1;
              break;
            }
            return _context72.a(2, XcloudInterceptor.handleLogin(request, init));
          case 1:
            if (!url.endsWith("/sessions/cloud/play")) {
              _context72.n = 2;
              break;
            }
            return _context72.a(2, XcloudInterceptor.handlePlay(request, init));
          case 2:
            if (!(url.includes("xboxlive.com") && url.includes("/waittime/"))) {
              _context72.n = 3;
              break;
            }
            return _context72.a(2, XcloudInterceptor.handleWaitTime(request, init));
          case 3:
            if (!url.endsWith("/configuration")) {
              _context72.n = 4;
              break;
            }
            return _context72.a(2, XcloudInterceptor.handleConfiguration(request, init));
          case 4:
            if (!(url && url.endsWith("/ice") && url.includes("/sessions/") && request.method === "GET")) {
              _context72.n = 5;
              break;
            }
            return _context72.a(2, patchIceCandidates(request));
          case 5:
            return _context72.a(2, NATIVE_FETCH(request, init));
        }
      }, _callee72);
    }))();
  }
}
_defineProperty(XcloudInterceptor, "SERVER_EXTRA_INFO", {
  EastUS: ["ðŸ‡ºðŸ‡¸", "america-north"],
  EastUS2: ["ðŸ‡ºðŸ‡¸", "america-north"],
  NorthCentralUs: ["ðŸ‡ºðŸ‡¸", "america-north"],
  SouthCentralUS: ["ðŸ‡ºðŸ‡¸", "america-north"],
  WestUS: ["ðŸ‡ºðŸ‡¸", "america-north"],
  WestUS2: ["ðŸ‡ºðŸ‡¸", "america-north"],
  MexicoCentral: ["ðŸ‡²ðŸ‡½", "america-north"],
  BrazilSouth: ["ðŸ‡§ðŸ‡·", "america-south"],
  ChileCentral: ["ðŸ‡¨ðŸ‡±", "america-south"],
  JapanEast: ["ðŸ‡¯ðŸ‡µ", "asia"],
  KoreaCentral: ["ðŸ‡°ðŸ‡·", "asia"],
  AustraliaEast: ["ðŸ‡¦ðŸ‡º", "australia"],
  AustraliaSouthEast: ["ðŸ‡¦ðŸ‡º", "australia"],
  SwedenCentral: ["ðŸ‡¸ðŸ‡ª", "europe"],
  UKSouth: ["ðŸ‡¬ðŸ‡§", "europe"],
  WestEurope: ["ðŸ‡³ðŸ‡±", "europe"]
});
function clearApplicationInsightsBuffers() {
  window.sessionStorage.removeItem("AI_buffer"), window.sessionStorage.removeItem("AI_sentBuffer");
}
function clearDbLogs(dbName, table) {
  var request = window.indexedDB.open(dbName);
  request.onsuccess = e => {
    var db = e.target.result;
    try {
      var objectStoreRequest = db.transaction(table, "readwrite").objectStore(table).clear();
      objectStoreRequest.onsuccess = () => BxLogger.info("clearDbLogs", `Cleared ${dbName}.${table}`);
    } catch (ex) {}
  };
}
function clearAllLogs() {
  clearApplicationInsightsBuffers(), clearDbLogs("StreamClientLogHandler", "logs"), clearDbLogs("XCloudAppLogs", "logs");
}
function updateIceCandidates(candidates, options) {
  var pattern = new RegExp(/*#__PURE__*/_wrapRegExp(/a=candidate:(\d+) (\d+) UDP (\d+) ([^\s]+) (\d+) (.*)/, {
      foundation: 1,
      component: 2,
      priority: 3,
      ip: 4,
      port: 5,
      the_rest: 6
    })),
    lst = [];
  var _iterator42 = _createForOfIteratorHelper(candidates),
    _step42;
  try {
    for (_iterator42.s(); !(_step42 = _iterator42.n()).done;) {
      var item2 = _step42.value;
      if (item2.candidate == "a=end-of-candidates") continue;
      var _match4 = pattern.exec(item2.candidate);
      if (_match4 && _match4.groups) {
        var groups = _match4.groups;
        lst.push(groups);
      }
    }
  } catch (err) {
    _iterator42.e(err);
  } finally {
    _iterator42.f();
  }
  if (options.preferIpv6Server) lst.sort((a, b) => {
    var firstIp = a.ip,
      secondIp = b.ip;
    return !firstIp.includes(":") && secondIp.includes(":") ? 1 : -1;
  });
  var newCandidates = [],
    foundation = 1,
    newCandidate = candidate => {
      return {
        candidate,
        messageType: "iceCandidate",
        sdpMLineIndex: "0",
        sdpMid: "0"
      };
    };
  if (lst.forEach(item2 => {
    item2.foundation = foundation, item2.priority = foundation == 1 ? 2130706431 : 1, newCandidates.push(newCandidate(`a=candidate:${item2.foundation} 1 UDP ${item2.priority} ${item2.ip} ${item2.port} ${item2.the_rest}`)), ++foundation;
  }), options.consoleAddrs) for (var ip in options.consoleAddrs) {
    var _iterator43 = _createForOfIteratorHelper(options.consoleAddrs[ip]),
      _step43;
    try {
      for (_iterator43.s(); !(_step43 = _iterator43.n()).done;) {
        var port = _step43.value;
        newCandidates.push(newCandidate(`a=candidate:${newCandidates.length + 1} 1 UDP 1 ${ip} ${port} typ host`));
      }
    } catch (err) {
      _iterator43.e(err);
    } finally {
      _iterator43.f();
    }
  }
  return newCandidates.push(newCandidate("a=end-of-candidates")), BxLogger.info("ICE Candidates", newCandidates), newCandidates;
}
function patchIceCandidates(_x9, _x0) {
  return _patchIceCandidates.apply(this, arguments);
}
function _patchIceCandidates() {
  _patchIceCandidates = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee85(request, consoleAddrs) {
    var response, text, options, obj, exchangeResponse;
    return _regenerator().w(function (_context85) {
      while (1) switch (_context85.n) {
        case 0:
          _context85.n = 1;
          return NATIVE_FETCH(request);
        case 1:
          response = _context85.v;
          _context85.n = 2;
          return response.clone().text();
        case 2:
          text = _context85.v;
          if (text.length) {
            _context85.n = 3;
            break;
          }
          return _context85.a(2, response);
        case 3:
          options = {
            preferIpv6Server: getGlobalPref(consoleAddrs ? "xhome.ipv6.prefer" : "server.ipv6.prefer"),
            consoleAddrs
          }, obj = JSON.parse(text), exchangeResponse = JSON.parse(obj.exchangeResponse);
          return _context85.a(2, (exchangeResponse = updateIceCandidates(exchangeResponse, options), obj.exchangeResponse = JSON.stringify(exchangeResponse), response.json = () => Promise.resolve(obj), response.text = () => Promise.resolve(JSON.stringify(obj)), response));
      }
    }, _callee85);
  }));
  return _patchIceCandidates.apply(this, arguments);
}
function interceptHttpRequests() {
  var BLOCKED_URLS = [];
  if (getGlobalPref("block.tracking")) clearAllLogs(), BLOCKED_URLS.push("https://arc.msn.com", "https://browser.events.data.microsoft.com", "https://dc.services.visualstudio.com", "https://2c06dea3f26c40c69b8456d319791fd0@o427368.ingest.sentry.io", "https://mscom.demdex.net");
  var blockFeatures2 = getGlobalPref("block.features");
  if (blockFeatures2.includes("chat")) BLOCKED_URLS.push("https://xblmessaging.xboxlive.com/network/xbox/users/me/inbox");
  if (blockFeatures2.includes("friends")) BLOCKED_URLS.push("https://peoplehub.xboxlive.com/users/me/people/social", "https://peoplehub.xboxlive.com/users/me/people/recommendations");
  if (blockAllNotifications()) BLOCKED_URLS.push("https://notificationinbox.xboxlive.com/");
  var xhrPrototype = XMLHttpRequest.prototype,
    nativeXhrOpen = xhrPrototype.open,
    nativeXhrSend = xhrPrototype.send;
  xhrPrototype.open = function (method, url) {
    return this._url = url, nativeXhrOpen.apply(this, arguments);
  }, xhrPrototype.send = function () {
    for (var _len3 = arguments.length, arg = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
      arg[_key3] = arguments[_key3];
    }
    for (var _i11 = 0, _BLOCKED_URLS = BLOCKED_URLS; _i11 < _BLOCKED_URLS.length; _i11++) {
      var url = _BLOCKED_URLS[_i11];
      if (this._url.startsWith(url)) {
        if (url === "https://dc.services.visualstudio.com") window.setTimeout(clearAllLogs, 1000);
        return BxLogger.warning("Blocked URL", url), !1;
      }
    }
    return nativeXhrSend.apply(this, arguments);
  };
  var gamepassAllGames = [],
    IGNORED_DOMAINS = ["accounts.xboxlive.com", "chat.xboxlive.com", "notificationinbox.xboxlive.com", "peoplehub.xboxlive.com", "peoplehub-public.xboxlive.com", "rta.xboxlive.com", "userpresence.xboxlive.com", "xblmessaging.xboxlive.com", "consent.config.office.com", "arc.msn.com", "browser.events.data.microsoft.com", "dc.services.visualstudio.com", "2c06dea3f26c40c69b8456d319791fd0@o427368.ingest.sentry.io"];
  window.BX_FETCH = window.fetch = /*#__PURE__*/function () {
    var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee73(request, init) {
      var url, _i12, _BLOCKED_URLS2, blocked, domain, response, json, key, _response, obj, i, customList, newCustomList, _response2, _obj, _newCustomList, requestType, _t36, _t37;
      return _regenerator().w(function (_context73) {
        while (1) switch (_context73.p = _context73.n) {
          case 0:
            url = typeof request === "string" ? request : request.url;
            _i12 = 0, _BLOCKED_URLS2 = BLOCKED_URLS;
          case 1:
            if (!(_i12 < _BLOCKED_URLS2.length)) {
              _context73.n = 3;
              break;
            }
            blocked = _BLOCKED_URLS2[_i12];
            if (!url.startsWith(blocked)) {
              _context73.n = 2;
              break;
            }
            return _context73.a(2, (BxLogger.warning("Blocked URL", url), new Response('{"acc":1,"webResult":{}}', {
              status: 200,
              statusText: "200 OK"
            })));
          case 2:
            _i12++;
            _context73.n = 1;
            break;
          case 3:
            _context73.p = 3;
            domain = new URL(url).hostname;
            if (!IGNORED_DOMAINS.includes(domain)) {
              _context73.n = 4;
              break;
            }
            return _context73.a(2, NATIVE_FETCH(request, init));
          case 4:
            _context73.n = 6;
            break;
          case 5:
            _context73.p = 5;
            _t36 = _context73.v;
            return _context73.a(2, NATIVE_FETCH(request, init));
          case 6:
            if (!url.startsWith("https://emerald.xboxservices.com/xboxcomfd/experimentation")) {
              _context73.n = 11;
              break;
            }
            _context73.p = 7;
            _context73.n = 8;
            return NATIVE_FETCH(request, init);
          case 8:
            response = _context73.v;
            _context73.n = 9;
            return response.json();
          case 9:
            json = _context73.v;
            if (json && json.exp && json.exp.treatments) for (key in FeatureGates) json.exp.treatments[key] = FeatureGates[key];
            return _context73.a(2, (response.json = () => Promise.resolve(json), response));
          case 10:
            _context73.p = 10;
            _t37 = _context73.v;
            return _context73.a(2, (console.log(_t37), NATIVE_FETCH(request, init)));
          case 11:
            if (!(STATES.userAgent.capabilities.touch && url.includes("catalog.gamepass.com/sigls/"))) {
              _context73.n = 14;
              break;
            }
            _context73.n = 12;
            return NATIVE_FETCH(request, init);
          case 12:
            _response = _context73.v;
            _context73.n = 13;
            return _response.clone().json();
          case 13:
            obj = _context73.v;
            if (url.includes("29a81209-df6f-41fd-a528-2ae6b91f719c") || url.includes("ce573635-7c18-4d0c-9d68-90b932393470")) for (i = 1; i < obj.length; i++) gamepassAllGames.push(obj[i].id);else if (url.includes("9c86f07a-f3e8-45ad-82a0-a1f759597059")) try {
              customList = TouchController.getCustomList();
              customList = customList.filter(id => gamepassAllGames.includes(id));
              newCustomList = customList.map(item2 => ({
                id: item2
              }));
              obj.push(...newCustomList);
            } catch (e) {
              console.log(e);
            }
            return _context73.a(2, (_response.json = () => Promise.resolve(obj), _response));
          case 14:
            if (!(BX_FLAGS.ForceNativeMkbTitles && url.includes("catalog.gamepass.com/sigls/") && url.includes("8fa264dd-124f-4af3-97e8-596fcdf4b486"))) {
              _context73.n = 17;
              break;
            }
            _context73.n = 15;
            return NATIVE_FETCH(request, init);
          case 15:
            _response2 = _context73.v;
            _context73.n = 16;
            return _response2.clone().json();
          case 16:
            _obj = _context73.v;
            try {
              _newCustomList = BX_FLAGS.ForceNativeMkbTitles.map(item2 => ({
                id: item2
              }));
              _obj.push(..._newCustomList);
            } catch (e) {
              console.log(e);
            }
            return _context73.a(2, (_response2.json = () => Promise.resolve(_obj), _response2));
          case 17:
            if (url.includes("/sessions/home") || url.includes("xhome.") || window.location.pathname.includes("/play/consoles/launch/") && url.endsWith("/inputconfigs")) requestType = "xhome";else requestType = "xcloud";
            if (!(requestType === "xhome")) {
              _context73.n = 18;
              break;
            }
            return _context73.a(2, XhomeInterceptor.handle(request));
          case 18:
            return _context73.a(2, XcloudInterceptor.handle(request, init));
        }
      }, _callee73, null, [[7, 10], [3, 5]]);
    }));
    return function (_x1, _x10) {
      return _ref1.apply(this, arguments);
    };
  }();
}
function generateMsDeviceInfo(osName) {
  return {
    appInfo: {
      env: {
        clientAppId: window.location.host,
        clientAppType: "browser",
        clientAppVersion: "26.1.97",
        clientSdkVersion: "10.3.7",
        httpEnvironment: "prod",
        sdkInstallId: ""
      }
    },
    dev: {
      os: {
        name: osName,
        ver: "22631.2715",
        platform: "desktop"
      },
      hw: {
        make: "Microsoft",
        model: "unknown",
        sdktype: "web"
      },
      browser: {
        browserName: "chrome",
        browserVersion: "130.0"
      },
      displayInfo: {
        dimensions: {
          widthInPixels: 1920,
          heightInPixels: 1080
        },
        pixelDensity: {
          dpiX: 1,
          dpiY: 1
        }
      }
    }
  };
}
function getOsNameFromResolution(resolution) {
  var osName;
  switch (resolution) {
    case "1080p-hq":
      osName = "tizen";
      break;
    case "1080p":
      osName = "windows";
      break;
    default:
      osName = "android";
      break;
  }
  return osName;
}
function addCss() {
  var css = ':root{--bx-title-font:Bahnschrift,Arial,Helvetica,sans-serif;--bx-title-font-semibold:Bahnschrift Semibold,Arial,Helvetica,sans-serif;--bx-normal-font:"Segoe UI",Arial,Helvetica,sans-serif;--bx-monospaced-font:Consolas,"Courier New",Courier,monospace;--bx-promptfont-font:promptfont;--bx-button-height:40px;--bx-default-button-color:#2d3036;--bx-default-button-rgb:45,48,54;--bx-default-button-hover-color:#515863;--bx-default-button-hover-rgb:81,88,99;--bx-default-button-active-color:#222428;--bx-default-button-active-rgb:34,36,40;--bx-default-button-disabled-color:#8e8e8e;--bx-default-button-disabled-rgb:142,142,142;--bx-primary-button-color:#008746;--bx-primary-button-rgb:0,135,70;--bx-primary-button-hover-color:#04b358;--bx-primary-button-hover-rgb:4,179,88;--bx-primary-button-active-color:#044e2a;--bx-primary-button-active-rgb:4,78,42;--bx-primary-button-disabled-color:#448262;--bx-primary-button-disabled-rgb:68,130,98;--bx-warning-button-color:#c16e04;--bx-warning-button-rgb:193,110,4;--bx-warning-button-hover-color:#fa9005;--bx-warning-button-hover-rgb:250,144,5;--bx-warning-button-active-color:#965603;--bx-warning-button-active-rgb:150,86,3;--bx-warning-button-disabled-color:#a2816c;--bx-warning-button-disabled-rgb:162,129,108;--bx-danger-button-color:#c10404;--bx-danger-button-rgb:193,4,4;--bx-danger-button-hover-color:#e61d1d;--bx-danger-button-hover-rgb:230,29,29;--bx-danger-button-active-color:#a26c6c;--bx-danger-button-active-rgb:162,108,108;--bx-danger-button-disabled-color:#bd8282;--bx-danger-button-disabled-rgb:189,130,130;--bx-fullscreen-text-z-index:9999;--bx-toast-z-index:6000;--bx-key-binding-dialog-z-index:5010;--bx-key-binding-dialog-overlay-z-index:5000;--bx-stats-bar-z-index:4010;--bx-navigation-dialog-z-index:3010;--bx-navigation-dialog-overlay-z-index:3000;--bx-mkb-pointer-lock-msg-z-index:2000;--bx-game-bar-z-index:1000;--bx-screenshot-animation-z-index:200;--bx-wait-time-box-z-index:100}@font-face{font-family:\'promptfont\';src:url("https://redphx.github.io/better-xcloud/fonts/promptfont.otf");unicode-range:U+2196-E011,U+27F6,U+FF31}#StreamHud div[class^=HUDButton-module__hiddenContainer] ~ div:not([class^=HUDButton-module__hiddenContainer]){opacity:0;pointer-events:none !important;position:absolute;top:-9999px;left:-9999px}@media screen and (min-width:641px) and (max-width:767px){header button[class^="ExperienceDropdown-module__toggleButton"],header button[class^="XboxButton-module__headerXboxButton"]{margin-right:10px !important}header a[href="/play"] > div > div,header button[class^="ExperienceDropdown-module__toggleButton"] > div > div{font-size:12px}header a[href="/play"] > div > svg,header button[class^="ExperienceDropdown-module__toggleButton"] > div > svg{width:20px;height:20px}}@media screen and (max-width:640px){header a[href="/play"],header button[class^="ExperienceDropdown-module__toggleButton"]{display:none}}.bx-full-width{width:100% !important}.bx-full-height{height:100% !important}.bx-auto-height{height:auto !important}.bx-no-scroll{overflow:hidden !important}.bx-hide-scroll-bar{scrollbar-width:none}.bx-hide-scroll-bar::-webkit-scrollbar{display:none}.bx-gone{display:none !important}.bx-offscreen{position:absolute !important;top:-9999px !important;left:-9999px !important;visibility:hidden !important}.bx-hidden{visibility:hidden !important}.bx-invisible{opacity:0}.bx-unclickable{pointer-events:none}.bx-pixel{width:1px !important;height:1px !important}.bx-no-margin{margin:0 !important}.bx-no-padding{padding:0 !important}.bx-prompt{font-family:var(--bx-promptfont-font) !important}.bx-monospaced{font-family:var(--bx-monospaced-font) !important}.bx-line-through{text-decoration:line-through !important}.bx-normal-case{text-transform:none !important}.bx-normal-link{text-transform:none !important;text-align:left !important;font-weight:400 !important;font-family:var(--bx-normal-font) !important}.bx-frosted{backdrop-filter:blur(4px) brightness(1.5)}select[multiple],select[multiple]:focus{overflow:auto;border:none}select[multiple] option,select[multiple]:focus option{padding:4px 6px}select[multiple] option:checked,select[multiple]:focus option:checked{background:#1a7bc0 linear-gradient(0deg,#1a7bc0 0%,#1a7bc0 100%)}select[multiple] option:checked::before,select[multiple]:focus option:checked::before{content:\'â˜‘ï¸\';font-size:12px;display:inline-block;margin-right:6px;height:100%;line-height:100%;vertical-align:middle}#headerArea,#uhfSkipToMain,.uhf-footer{display:none}#game-stream div[class^=NotFocusedDialog]{position:absolute !important;top:-9999px !important;left:-9999px !important;width:0 !important;height:0 !important}#game-stream video:not([src]){visibility:hidden}.bx-game-tile-wait-time{position:absolute;top:0;left:0;z-index:1;background:rgba(0,0,0,0.5);display:flex;border-radius:4px 0 4px 0;align-items:center;padding:4px 8px}.bx-game-tile-wait-time svg{width:14px;height:16px;margin-right:2px}.bx-game-tile-wait-time span{display:inline-block;height:16px;line-height:16px;font-size:12px;font-weight:bold;margin-left:2px}.bx-game-tile-wait-time[data-duration=short]{background-color:rgba(0,133,133,0.75)}.bx-game-tile-wait-time[data-duration=medium]{background-color:rgba(213,133,0,0.75)}.bx-game-tile-wait-time[data-duration=long]{background-color:rgba(150,0,0,0.75)}.bx-fullscreen-text{position:fixed;top:0;bottom:0;left:0;right:0;background:rgba(0,0,0,0.8);z-index:var(--bx-fullscreen-text-z-index);line-height:100vh;color:#fff;text-align:center;font-weight:400;font-family:var(--bx-normal-font);font-size:1.3rem;user-select:none;-webkit-user-select:none}#root section[class*=DeviceCodePage-module__page]{margin-left:20px !important;margin-right:20px !important;margin-top:20px !important;max-width:800px !important}#root div[class*=DeviceCodePage-module__back]{display:none}.bx-blink-me{animation:bx-blinker 1s linear infinite}.bx-horizontal-shaking{animation:bx-horizontal-shaking .4s ease-in-out 2}@-moz-keyframes bx-blinker{100%{opacity:0}}@-webkit-keyframes bx-blinker{100%{opacity:0}}@-o-keyframes bx-blinker{100%{opacity:0}}@keyframes bx-blinker{100%{opacity:0}}@-moz-keyframes bx-horizontal-shaking{0%{transform:translateX(0)}25%{transform:translateX(5px)}50%{transform:translateX(-5px)}75%{transform:translateX(5px)}100%{transform:translateX(0)}}@-webkit-keyframes bx-horizontal-shaking{0%{transform:translateX(0)}25%{transform:translateX(5px)}50%{transform:translateX(-5px)}75%{transform:translateX(5px)}100%{transform:translateX(0)}}@-o-keyframes bx-horizontal-shaking{0%{transform:translateX(0)}25%{transform:translateX(5px)}50%{transform:translateX(-5px)}75%{transform:translateX(5px)}100%{transform:translateX(0)}}@keyframes bx-horizontal-shaking{0%{transform:translateX(0)}25%{transform:translateX(5px)}50%{transform:translateX(-5px)}75%{transform:translateX(5px)}100%{transform:translateX(0)}}.bx-button{--button-rgb:var(--bx-default-button-rgb);--button-hover-rgb:var(--bx-default-button-hover-rgb);--button-active-rgb:var(--bx-default-button-active-rgb);--button-disabled-rgb:var(--bx-default-button-disabled-rgb);background-color:rgb(var(--button-rgb));user-select:none;-webkit-user-select:none;color:#fff;font-family:var(--bx-title-font-semibold);font-size:14px;border:none;font-weight:400;height:var(--bx-button-height);border-radius:4px;padding:0 8px;text-transform:uppercase;cursor:pointer;overflow:hidden}.bx-button:not([disabled]):active{background-color:rgb(var(--button-active-rgb))}.bx-button:focus{outline:none !important}.bx-button:not([disabled]):not(:active):hover,.bx-button:not([disabled]):not(:active).bx-focusable:focus{background-color:rgb(var(--button-hover-rgb))}.bx-button:disabled{cursor:default;background-color:rgb(var(--button-disabled-rgb));opacity:.5}.bx-button.bx-ghost{background-color:transparent}.bx-button.bx-ghost:not([disabled]):not(:active):hover,.bx-button.bx-ghost:not([disabled]):not(:active).bx-focusable:focus{background-color:rgb(var(--button-hover-rgb))}.bx-button.bx-primary{--button-rgb:var(--bx-primary-button-rgb)}.bx-button.bx-primary:not([disabled]):active{--button-active-rgb:var(--bx-primary-button-active-rgb)}.bx-button.bx-primary:not([disabled]):not(:active):hover,.bx-button.bx-primary:not([disabled]):not(:active).bx-focusable:focus{--button-hover-rgb:var(--bx-primary-button-hover-rgb)}.bx-button.bx-primary:disabled{--button-disabled-rgb:var(--bx-primary-button-disabled-rgb)}.bx-button.bx-warning{--button-rgb:var(--bx-warning-button-rgb)}.bx-button.bx-warning:not([disabled]):active{--button-active-rgb:var(--bx-warning-button-active-rgb)}.bx-button.bx-warning:not([disabled]):not(:active):hover,.bx-button.bx-warning:not([disabled]):not(:active).bx-focusable:focus{--button-hover-rgb:var(--bx-warning-button-hover-rgb)}.bx-button.bx-warning:disabled{--button-disabled-rgb:var(--bx-warning-button-disabled-rgb)}.bx-button.bx-danger{--button-rgb:var(--bx-danger-button-rgb)}.bx-button.bx-danger:not([disabled]):active{--button-active-rgb:var(--bx-danger-button-active-rgb)}.bx-button.bx-danger:not([disabled]):not(:active):hover,.bx-button.bx-danger:not([disabled]):not(:active).bx-focusable:focus{--button-hover-rgb:var(--bx-danger-button-hover-rgb)}.bx-button.bx-danger:disabled{--button-disabled-rgb:var(--bx-danger-button-disabled-rgb)}.bx-button.bx-frosted{--button-alpha:.2;background-color:rgba(var(--button-rgb), var(--button-alpha))}.bx-button.bx-frosted:not([disabled]):not(:active):hover,.bx-button.bx-frosted:not([disabled]):not(:active).bx-focusable:focus{background-color:rgba(var(--button-hover-rgb), var(--button-alpha))}.bx-button.bx-drop-shadow{box-shadow:0 0 4px rgba(0,0,0,0.502)}.bx-button.bx-tall{height:calc(var(--bx-button-height) * 1.5) !important}.bx-button.bx-circular{border-radius:var(--bx-button-height);width:var(--bx-button-height);height:var(--bx-button-height)}.bx-button svg{display:inline-block;width:16px;height:var(--bx-button-height)}.bx-button span{display:inline-block;line-height:var(--bx-button-height);vertical-align:middle;color:#fff;overflow:hidden;white-space:nowrap}.bx-button span:not(:only-child){margin-inline-start:8px}.bx-button.bx-button-multi-lines{height:auto;text-align:left;padding:10px}.bx-button.bx-button-multi-lines span{line-height:unset;display:block}.bx-button.bx-button-multi-lines span:last-of-type{text-transform:none;font-weight:normal;font-family:"Segoe Sans Variable Text";font-size:12px;margin-top:4px}.bx-focusable{position:relative;overflow:visible}.bx-focusable::after{border:2px solid transparent;border-radius:10px}.bx-focusable:focus::after{content:\'\';border-color:#fff;position:absolute;top:-6px;left:-6px;right:-6px;bottom:-6px}html[data-active-input=touch] .bx-focusable:focus::after,html[data-active-input=mouse] .bx-focusable:focus::after{border-color:transparent !important}.bx-focusable.bx-circular::after{border-radius:var(--bx-button-height)}a.bx-button{display:inline-block}a.bx-button.bx-full-width{text-align:center}button.bx-inactive{pointer-events:none;opacity:.2;background:transparent !important}.bx-header-remote-play-button{height:auto;margin-right:8px !important}.bx-header-remote-play-button svg{width:24px;height:24px}.bx-header-settings-button{line-height:30px;font-size:14px;text-transform:uppercase;position:relative}.bx-header-settings-button[data-update-available]::before{content:\'ðŸŒŸ\' !important;line-height:var(--bx-button-height);display:inline-block;margin-left:4px}.bx-key-binding-dialog-overlay{position:fixed;inset:0;z-index:var(--bx-key-binding-dialog-overlay-z-index);background:#000;opacity:50%}.bx-key-binding-dialog{display:flex;flex-flow:column;max-height:90vh;position:fixed;top:50%;left:50%;margin-right:-50%;transform:translate(-50%,-50%);min-width:420px;padding:16px;border-radius:8px;z-index:var(--bx-key-binding-dialog-z-index);background:#1a1b1e;color:#fff;font-weight:400;font-size:16px;font-family:var(--bx-normal-font);box-shadow:0 0 6px #000;user-select:none;-webkit-user-select:none}.bx-key-binding-dialog *:focus{outline:none !important}.bx-key-binding-dialog h2{margin-bottom:12px;color:#fff;display:block;font-family:var(--bx-title-font);font-size:32px;font-weight:400;line-height:var(--bx-button-height)}.bx-key-binding-dialog > div{overflow:auto;padding:2px 0}.bx-key-binding-dialog > button{padding:8px 32px;margin:10px auto 0;border:none;border-radius:4px;display:block;background-color:#2d3036;text-align:center;color:#fff;text-transform:uppercase;font-family:var(--bx-title-font);font-weight:400;line-height:18px;font-size:14px}@media (hover:hover){.bx-key-binding-dialog > button:hover{background-color:#515863}}.bx-key-binding-dialog > button:focus{background-color:#515863}.bx-key-binding-dialog ul{margin-bottom:1rem}.bx-key-binding-dialog ul li{display:none}.bx-key-binding-dialog ul[data-flags*="[1]"] > li[data-flag="1"],.bx-key-binding-dialog ul[data-flags*="[2]"] > li[data-flag="2"],.bx-key-binding-dialog ul[data-flags*="[4]"] > li[data-flag="4"],.bx-key-binding-dialog ul[data-flags*="[8]"] > li[data-flag="8"]{display:list-item}@media screen and (max-width:450px){.bx-key-binding-dialog{min-width:100%}}.bx-navigation-dialog{position:absolute;z-index:var(--bx-navigation-dialog-z-index);font-family:var(--bx-title-font)}.bx-navigation-dialog *:focus{outline:none !important}.bx-navigation-dialog select:disabled{-webkit-appearance:none;text-align-last:right;text-align:right;color:#fff;background:#131416;border:none;border-radius:4px;padding:0 5px}.bx-navigation-dialog .bx-focusable::after{border-radius:4px}.bx-navigation-dialog .bx-focusable:focus::after{top:0;left:0;right:0;bottom:0}.bx-navigation-dialog-overlay{position:fixed;background:rgba(11,11,11,0.89);top:0;left:0;right:0;bottom:0;z-index:var(--bx-navigation-dialog-overlay-z-index)}.bx-navigation-dialog-overlay[data-is-playing="true"]{background:transparent}.bx-centered-dialog{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);color:#fff;background:#1a1b1e;border-radius:10px;min-width:min(calc(100vw - 20px), 500px);max-width:calc(100vw - 20px);margin:0 0 0 auto;padding:16px;max-height:95vh;flex-direction:column;overflow:hidden;display:flex;flex-direction:column}.bx-centered-dialog .bx-dialog-title{display:flex;flex-direction:row;align-items:center;margin-bottom:10px}.bx-centered-dialog .bx-dialog-title p{padding:0;margin:0;flex:1;font-size:1.5rem;font-weight:bold}.bx-centered-dialog .bx-dialog-title button{flex-shrink:0}.bx-centered-dialog .bx-dialog-content{flex:1;padding:6px;overflow:auto;overflow-x:hidden}.bx-centered-dialog .bx-dialog-preset-tools{display:flex;margin-bottom:12px;gap:6px}.bx-centered-dialog .bx-dialog-preset-tools button{align-self:center;min-height:50px}.bx-centered-dialog .bx-default-preset-note{font-size:12px;font-style:italic;text-align:center;margin-bottom:10px}.bx-centered-dialog input,.bx-settings-dialog input{accent-color:var(--bx-primary-button-color)}.bx-centered-dialog input:focus,.bx-settings-dialog input:focus{accent-color:var(--bx-danger-button-color)}.bx-centered-dialog select:disabled,.bx-settings-dialog select:disabled{-webkit-appearance:none;background:transparent;text-align-last:right;border:none;color:#fff}.bx-centered-dialog select option:disabled,.bx-settings-dialog select option:disabled{display:none}.bx-centered-dialog input[type=checkbox]:focus,.bx-settings-dialog input[type=checkbox]:focus,.bx-centered-dialog select:focus,.bx-settings-dialog select:focus{filter:drop-shadow(1px 0 0 #fff) drop-shadow(-1px 0 0 #fff) drop-shadow(0 1px 0 #fff) drop-shadow(0 -1px 0 #fff)}.bx-centered-dialog a,.bx-settings-dialog a{color:#1c9d1c;text-decoration:none}.bx-centered-dialog a:hover,.bx-settings-dialog a:hover,.bx-centered-dialog a:focus,.bx-settings-dialog a:focus{color:#5dc21e}.bx-centered-dialog label,.bx-settings-dialog label{margin:0}.bx-controller-shortcuts-manager-container .bx-shortcut-note{margin-top:10px;font-size:14px;text-align:center}.bx-controller-shortcuts-manager-container .bx-shortcut-row{display:flex;gap:10px;margin-bottom:10px;align-items:center}.bx-controller-shortcuts-manager-container .bx-shortcut-row label.bx-prompt{flex-shrink:0;font-size:32px;margin:0}.bx-controller-shortcuts-manager-container .bx-shortcut-row label.bx-prompt::first-letter{letter-spacing:6px}.bx-controller-shortcuts-manager-container select:disabled{text-align:left;text-align-last:left}.bx-keyboard-shortcuts-manager-container{display:flex;flex-direction:column;gap:16px}.bx-keyboard-shortcuts-manager-container fieldset{background:#2a2a2a;border:1px solid #2a2a2a;border-radius:4px;padding:4px}.bx-keyboard-shortcuts-manager-container legend{width:auto;padding:4px 8px;margin:0 4px 4px;background:#004f87;box-shadow:0 2px 0 #071e3d;border-radius:4px;font-size:14px;font-weight:bold;text-transform:uppercase}.bx-keyboard-shortcuts-manager-container .bx-settings-row{background:none;padding:10px}.bx-settings-dialog{display:flex;position:fixed;top:0;right:0;bottom:0;opacity:.98;user-select:none;-webkit-user-select:none}.bx-settings-dialog .bx-settings-reload-note{font-size:.8rem;display:block;padding:8px;font-style:italic;font-weight:normal;height:var(--bx-button-height)}.bx-settings-tabs-container{position:fixed;width:48px;max-height:100vh;display:flex;flex-direction:column}.bx-settings-tabs-container > div:last-of-type{display:flex;flex-direction:column;align-items:end}.bx-settings-tabs-container > div:last-of-type button{flex-shrink:0;border-top-right-radius:0;border-bottom-right-radius:0;margin-top:8px;height:unset;padding:8px 10px}.bx-settings-tabs-container > div:last-of-type button svg{width:16px;height:16px}.bx-settings-tabs{display:flex;flex-direction:column;border-radius:0 0 0 8px;box-shadow:0 0 6px #000;overflow:overlay;flex:1}.bx-settings-tabs svg{width:24px;height:24px;padding:10px;flex-shrink:0;box-sizing:content-box;background:#131313;cursor:pointer;border-left:4px solid #1e1e1e}.bx-settings-tabs svg.bx-active{background:#222;border-color:#008746}.bx-settings-tabs svg:not(.bx-active):hover{background:#2f2f2f;border-color:#484848}.bx-settings-tabs svg:focus{border-color:#fff}.bx-settings-tabs svg[data-group=global][data-need-refresh=true]{background:var(--bx-danger-button-color) !important}.bx-settings-tabs svg[data-group=global][data-need-refresh=true]:hover{background:var(--bx-danger-button-hover-color) !important}.bx-settings-tab-contents{flex-direction:column;margin-left:48px;width:450px;background:#1a1b1e;color:#fff;font-weight:400;font-size:16px;font-family:var(--bx-title-font);text-align:center;box-shadow:0 0 6px #000;overflow:overlay;z-index:1}.bx-settings-tab-contents .bx-top-buttons{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}.bx-settings-tab-contents .bx-top-buttons .bx-button{display:block}.bx-settings-tab-contents h2{margin:16px 0 8px 0;display:flex;align-items:center}.bx-settings-tab-contents h2:first-of-type{margin-top:0}.bx-settings-tab-contents h2 span{display:inline-block;font-size:20px;font-weight:bold;text-align:left;flex:1;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;min-height:var(--bx-button-height);align-content:center}@media (max-width:500px){.bx-settings-tab-contents{width:calc(100vw - 48px)}}.bx-settings-row{display:flex;gap:10px;padding:16px 10px;background:#2a2a2a;border-bottom:1px solid #343434}.bx-settings-row:hover,.bx-settings-row:focus-within{background-color:#242424}.bx-settings-row:not(:has(> input[type=checkbox])){flex-wrap:wrap}.bx-settings-row > span.bx-settings-label{font-size:14px;display:block;text-align:left;align-self:center;margin-bottom:0 !important;flex:1}.bx-settings-row > span.bx-settings-label svg{width:20px;height:20px;margin-inline-end:8px}.bx-settings-row > span.bx-settings-label + *{margin:0 0 0 auto}.bx-settings-row[data-multi-lines="true"]{flex-direction:column}.bx-settings-row[data-multi-lines="true"] > span.bx-settings-label{align-self:start}.bx-settings-row[data-multi-lines="true"] > span.bx-settings-label + *{margin:unset}.bx-settings-row.bx-settings-important-row{background:#733b00}.bx-settings-dialog-note{display:block;color:#afafb0;font-size:12px;font-weight:lighter;font-style:italic}.bx-settings-dialog-note:not(:has(a)){margin-top:4px}.bx-settings-dialog-note a{display:inline-block;padding:4px}.bx-settings-custom-user-agent{display:block;width:100%;padding:6px}.bx-donation-link{display:block;text-align:center;text-decoration:none;height:20px;line-height:20px;font-size:14px;margin-top:10px;margin-bottom:10px}.bx-debug-info button{margin-top:10px}.bx-debug-info pre{margin-top:10px;cursor:copy;color:#fff;padding:8px;border:1px solid #2d2d2d;background:#212121;white-space:break-spaces;text-align:left}.bx-debug-info pre:hover{background:#272727}.bx-settings-app-version{margin-top:10px;text-align:center;color:#747474;font-size:12px}.bx-note-unsupported{display:block;font-size:12px;font-style:italic;font-weight:normal;color:#828282}.bx-settings-tab-content{padding:10px}.bx-settings-tab-content > div *:not(.bx-settings-row):has(+ .bx-settings-row) + .bx-settings-row:has(+ .bx-settings-row){border-top-left-radius:6px;border-top-right-radius:6px}.bx-settings-tab-content > div .bx-settings-row:not(:has(+ .bx-settings-row)){border:none;border-bottom-left-radius:6px;border-bottom-right-radius:6px}.bx-settings-tab-content > div *:not(.bx-settings-row):has(+ .bx-settings-row) + .bx-settings-row:not(:has(+ .bx-settings-row)){border:none;border-radius:6px}.bx-settings-tab-content:not([data-game-id="-1"]) .bx-settings-row[data-override=true],.bx-settings-tab-content:not([data-game-id="-1"]) .bx-settings-row:has(*[data-override=true]){border-left:4px solid #ffa500 !important;border-top-left-radius:0 !important;border-bottom-left-radius:0 !important;padding-left:6px !important}.bx-suggest-toggler{text-align:left;display:flex;border-radius:4px;overflow:hidden;background:#003861;height:45px;align-items:center}.bx-suggest-toggler label{flex:1;align-content:center;padding:0 10px;background:#004f87;height:100%}.bx-suggest-toggler span{display:inline-block;align-self:center;padding:10px;width:45px;text-align:center}.bx-suggest-toggler:hover,.bx-suggest-toggler:focus{cursor:pointer;background:#005da1}.bx-suggest-toggler:hover label,.bx-suggest-toggler:focus label{background:#006fbe}.bx-suggest-toggler[bx-open] span{transform:rotate(90deg)}.bx-suggest-toggler[bx-open]+ .bx-suggest-box{display:block}.bx-suggest-box{display:none}.bx-suggest-wrapper{display:flex;flex-direction:column;gap:10px;margin:10px}.bx-suggest-note{font-size:11px;color:#8c8c8c;font-style:italic;font-weight:100}.bx-suggest-link{font-size:14px;display:inline-block;margin-top:4px;padding:4px}.bx-suggest-row{display:flex;flex-direction:row;gap:10px}.bx-suggest-row label{flex:1;overflow:overlay;border-radius:4px}.bx-suggest-row label .bx-suggest-label{background:#323232;padding:4px 10px;font-size:12px;text-align:left}.bx-suggest-row label .bx-suggest-value{padding:6px;font-size:14px}.bx-suggest-row label .bx-suggest-value.bx-suggest-change{background-color:var(--bx-warning-color)}.bx-suggest-row.bx-suggest-ok input{visibility:hidden}.bx-suggest-row.bx-suggest-ok .bx-suggest-label{background-color:#008114}.bx-suggest-row.bx-suggest-ok .bx-suggest-value{background-color:#13a72a}.bx-suggest-row.bx-suggest-change .bx-suggest-label{background-color:#a65e08}.bx-suggest-row.bx-suggest-change .bx-suggest-value{background-color:#d57f18}.bx-suggest-row.bx-suggest-change:hover label{cursor:pointer}.bx-suggest-row.bx-suggest-change:hover .bx-suggest-label{background-color:#995707}.bx-suggest-row.bx-suggest-change:hover .bx-suggest-value{background-color:#bd7115}.bx-suggest-row.bx-suggest-change input:not(:checked) + label{opacity:.5}.bx-suggest-row.bx-suggest-change input:not(:checked) + label .bx-suggest-label{background-color:#2a2a2a}.bx-suggest-row.bx-suggest-change input:not(:checked) + label .bx-suggest-value{background-color:#393939}.bx-suggest-row.bx-suggest-change:hover input:not(:checked) + label{opacity:1}.bx-suggest-row.bx-suggest-change:hover input:not(:checked) + label .bx-suggest-label{background-color:#202020}.bx-suggest-row.bx-suggest-change:hover input:not(:checked) + label .bx-suggest-value{background-color:#303030}.bx-sub-content-box{background:#161616;padding:10px;box-shadow:0 0 12px #0f0f0f inset;border-radius:10px}.bx-settings-row .bx-sub-content-box{background:#202020;padding:12px;box-shadow:0 0 4px #000 inset;border-radius:6px}.bx-controller-extra-settings[data-has-gamepad=true] > :first-child{display:none}.bx-controller-extra-settings[data-has-gamepad=true] > :last-child{display:block}.bx-controller-extra-settings[data-has-gamepad=false] > :first-child{display:block}.bx-controller-extra-settings[data-has-gamepad=false] > :last-child{display:none}.bx-controller-extra-settings .bx-controller-extra-wrapper{flex:1;min-width:1px}.bx-controller-extra-settings .bx-sub-content-box{flex:1;text-align:left;display:flex;flex-direction:column;margin-top:10px}.bx-controller-extra-settings .bx-sub-content-box > label{font-size:14px}.bx-preset-row{display:flex;gap:8px}.bx-preset-row .bx-select{flex:1}.bx-stream-settings-selection{margin-bottom:8px;position:sticky;z-index:1000;top:0}.bx-stream-settings-selection > div{display:flex;gap:8px;background:#222;padding:10px;border-bottom:4px solid #353638;box-shadow:0 0 6px #000;position:relative;z-index:1}.bx-stream-settings-selection > div .bx-select{flex:1}.bx-stream-settings-selection > div .bx-select label{font-weight:bold;font-size:1.1rem;line-height:initial}.bx-stream-settings-selection > div .bx-select label span{line-height:initial}.bx-stream-settings-selection > div .bx-select .bx-select-indicators{display:none}.bx-stream-settings-selection p{font-family:var(--bx-promptfont-font),var(--bx-normal-font);margin:0;font-size:13px;background:rgba(80,80,80,0.949);height:25px;line-height:23px;position:absolute;bottom:-25px;left:0;right:0;text-shadow:0 1px #000}.bx-toast{user-select:none;-webkit-user-select:none;position:fixed;left:50%;top:24px;transform:translate(-50%,0);background:#212121;border-radius:10px;color:#fff;z-index:var(--bx-toast-z-index);font-family:var(--bx-normal-font);border:2px solid #fff;display:flex;align-items:center;opacity:0;overflow:clip;transition:opacity .2s ease-in;box-shadow:0 0 6px #000}.bx-toast.bx-show{opacity:.95}.bx-toast.bx-hide{opacity:0;pointer-events:none}.bx-toast-msg{font-size:14px;display:inline-block;padding:12px 16px;white-space:pre}.bx-toast-status{font-weight:bold;font-size:14px;text-transform:uppercase;display:inline-block;background:#fff;padding:12px 16px;color:#212121;white-space:pre}.bx-wait-time-box{position:fixed;top:0;right:0;background-color:rgba(0,0,0,0.8);color:#fff;z-index:var(--bx-wait-time-box-z-index);padding:12px;border-radius:0 0 0 8px}.bx-wait-time-box label{display:block;text-transform:uppercase;text-align:right;font-size:12px;font-weight:bold;margin:0}.bx-wait-time-box span{display:block;font-family:var(--bx-monospaced-font);text-align:right;font-size:16px;margin-bottom:10px}.bx-wait-time-box span:last-of-type{margin-bottom:0}.bx-remote-play-settings{margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid #2d2d2d;display:flex;flex-direction:column;gap:10px}.bx-remote-play-settings > div{display:flex;min-height:30px}.bx-remote-play-settings > div > label{flex:1;font-size:14px;align-self:center}.bx-remote-play-settings > div > label p{margin:4px 0 0;padding:0;color:#888;font-size:12px}.bx-remote-play-resolution{display:block}.bx-remote-play-resolution input[type="radio"]{accent-color:var(--bx-primary-button-color);margin-right:6px}.bx-remote-play-resolution input[type="radio"]:focus{accent-color:var(--bx-primary-button-hover-color)}.bx-remote-play-device-wrapper{display:flex;margin-bottom:12px;gap:10px}.bx-remote-play-device-wrapper:last-child{margin-bottom:2px}.bx-remote-play-device-info{flex:1;align-self:center}.bx-remote-play-device-name{font-size:14px;font-weight:bold;display:inline-block;vertical-align:middle}.bx-remote-play-console-type{font-size:8px;background:#004c87;color:#fff;display:inline-block;border-radius:8px;padding:2px 6px;margin-left:8px;vertical-align:middle}.bx-remote-play-power-state{color:#888;font-size:12px}.bx-remote-play-connect-button{min-height:100%}.bx-remote-play-buttons{display:flex;justify-content:space-between}select.bx-select{min-height:30px}div.bx-select{display:flex;align-items:stretch;flex:0 1 auto;gap:8px}div.bx-select select:disabled ~ button{display:none}div.bx-select select:disabled ~ div{background:#131416;color:#fff;pointer-events:none}div.bx-select select:disabled ~ div .bx-select-indicators{visibility:hidden}div.bx-select > div,div.bx-select button.bx-select-value{min-width:120px;text-align:left;line-height:24px;vertical-align:middle;background:#fff;color:#000;border-radius:4px;padding:2px 8px;display:flex;flex:1;flex-direction:column}div.bx-select > div{min-height:24px}div.bx-select > div input{display:inline-block;margin-right:8px}div.bx-select > div label{margin-bottom:0;font-size:14px;width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-height:15px}div.bx-select > div label span{display:block;font-size:10px;font-weight:bold;text-align:left;line-height:20px;white-space:pre;min-height:15px;align-content:center}div.bx-select button.bx-select-value{border:none;cursor:pointer;min-height:30px;font-size:.9rem;align-items:center}div.bx-select button.bx-select-value > div{display:flex;width:100%}div.bx-select button.bx-select-value span{flex:1;text-align:left;display:inline-block}div.bx-select button.bx-select-value input{margin:0 4px;accent-color:var(--bx-primary-button-color);pointer-events:none}div.bx-select button.bx-select-value:hover input,div.bx-select button.bx-select-value:focus input{accent-color:var(--bx-danger-button-color)}div.bx-select button.bx-select-value:hover::after,div.bx-select button.bx-select-value:focus::after{border-color:#4d4d4d !important}div.bx-select button.bx-button{border:none;width:24px;height:auto;padding:0;color:#fff;border-radius:4px;font-weight:bold;font-size:12px;font-family:var(--bx-monospaced-font);flex-shrink:0}div.bx-select button.bx-button span{line-height:unset}div.bx-select[data-controller-friendly=true] > div{box-sizing:content-box}div.bx-select[data-controller-friendly=true] select{position:absolute !important;top:-9999px !important;left:-9999px !important;visibility:hidden !important}div.bx-select[data-controller-friendly=false]{position:relative}div.bx-select[data-controller-friendly=false] > div{box-sizing:border-box}div.bx-select[data-controller-friendly=false] > div label{margin-right:24px}div.bx-select[data-controller-friendly=false] select:disabled{display:none}div.bx-select[data-controller-friendly=false] select:not(:disabled){cursor:pointer;position:absolute;top:0;right:0;bottom:0;display:block;opacity:0;z-index:calc(var(--bx-settings-z-index) + 1)}div.bx-select[data-controller-friendly=false] select:not(:disabled):hover + div{background:#f0f0f0}div.bx-select[data-controller-friendly=false] select:not(:disabled) + div label::after{content:\'â–¾\';font-size:14px;position:absolute;right:8px;pointer-events:none}.bx-select-indicators{display:flex;height:4px;gap:2px;margin-bottom:2px}.bx-select-indicators span{content:\' \';display:inline-block;flex:1;background:#cfcfcf;border-radius:4px;min-width:1px}.bx-select-indicators span[data-highlighted]{background:#9c9c9c;min-width:6px}.bx-select-indicators span[data-selected]{background:#aacfe7}.bx-select-indicators span[data-highlighted][data-selected]{background:#5fa3d0}.bx-guide-home-achievements-progress{display:flex;gap:10px;flex-direction:row}.bx-guide-home-achievements-progress .bx-button{margin-bottom:0 !important}body[data-bx-media-type=tv] .bx-guide-home-achievements-progress{flex-direction:column}body:not([data-bx-media-type=tv]) .bx-guide-home-achievements-progress{flex-direction:row}body:not([data-bx-media-type=tv]) .bx-guide-home-achievements-progress > button:first-of-type{flex:1}body:not([data-bx-media-type=tv]) .bx-guide-home-achievements-progress > button:last-of-type{width:40px}body:not([data-bx-media-type=tv]) .bx-guide-home-achievements-progress > button:last-of-type span{display:none}.bx-guide-home-buttons > div{display:flex;flex-direction:row;gap:12px}body[data-bx-media-type=tv] .bx-guide-home-buttons > div{flex-direction:column}body[data-bx-media-type=tv] .bx-guide-home-buttons > div button{margin-bottom:0 !important}body:not([data-bx-media-type=tv]) .bx-guide-home-buttons > div button span{display:none}.bx-guide-home-buttons[data-is-playing="true"] button[data-state=\'normal\']{display:none}.bx-guide-home-buttons[data-is-playing="false"] button[data-state=\'playing\']{display:none}#game-stream div[class^=StreamMenu-module__menuContainer] > div[class^=Menu-module]{overflow:visible}.bx-stream-menu-button-on{fill:#000 !important;background-color:#2d2d2d !important;color:#000 !important}.bx-stream-refresh-button{top:calc(env(safe-area-inset-top, 0px) + 10px + 50px) !important}body[data-media-type=default] .bx-stream-refresh-button{left:calc(env(safe-area-inset-left, 0px) + 11px) !important}body[data-media-type=tv] .bx-stream-refresh-button{top:calc(var(--gds-focus-borderSize) + 80px) !important}.bx-stream-home-button{top:calc(env(safe-area-inset-top, 0px) + 10px + 50px * 2) !important}body[data-media-type=default] .bx-stream-home-button{left:calc(env(safe-area-inset-left, 0px) + 12px) !important}body[data-media-type=tv] .bx-stream-home-button{top:calc(var(--gds-focus-borderSize) + 80px * 2) !important}div[data-testid=media-container][data-position=center]{display:flex}div[data-testid=media-container][data-position=top] video,div[data-testid=media-container][data-position=top] canvas{top:0}div[data-testid=media-container][data-position=bottom] video,div[data-testid=media-container][data-position=bottom] canvas{bottom:0}#game-stream video{margin:auto;align-self:center;background:#000;position:absolute;left:0;right:0}#game-stream canvas{align-self:center;margin:auto;position:absolute;left:0;right:0}#game-stream.bx-taking-screenshot:before{animation:bx-anim-taking-screenshot .5s ease;content:\' \';position:absolute;width:100%;height:100%;z-index:var(--bx-screenshot-animation-z-index)}#gamepass-dialog-root div[class^=Guide-module__guide] .bx-button{overflow:visible;margin-bottom:12px}@-moz-keyframes bx-anim-taking-screenshot{0%{border:0 solid rgba(255,255,255,0.502)}50%{border:8px solid rgba(255,255,255,0.502)}100%{border:0 solid rgba(255,255,255,0.502)}}@-webkit-keyframes bx-anim-taking-screenshot{0%{border:0 solid rgba(255,255,255,0.502)}50%{border:8px solid rgba(255,255,255,0.502)}100%{border:0 solid rgba(255,255,255,0.502)}}@-o-keyframes bx-anim-taking-screenshot{0%{border:0 solid rgba(255,255,255,0.502)}50%{border:8px solid rgba(255,255,255,0.502)}100%{border:0 solid rgba(255,255,255,0.502)}}@keyframes bx-anim-taking-screenshot{0%{border:0 solid rgba(255,255,255,0.502)}50%{border:8px solid rgba(255,255,255,0.502)}100%{border:0 solid rgba(255,255,255,0.502)}}.bx-number-stepper{text-align:center}.bx-number-stepper > div{display:flex;align-items:center}.bx-number-stepper > div span{flex:1;display:inline-block;min-width:40px;font-family:var(--bx-monospaced-font);white-space:pre;font-size:13px;margin:0 4px}.bx-number-stepper > div button{flex-shrink:0;border:none;width:24px;height:24px;margin:0;line-height:24px;background-color:var(--bx-default-button-color);color:#fff;border-radius:4px;font-weight:bold;font-size:14px;font-family:var(--bx-monospaced-font)}@media (hover:hover){.bx-number-stepper > div button:hover{background-color:var(--bx-default-button-hover-color)}}.bx-number-stepper > div button:active{background-color:var(--bx-default-button-hover-color)}.bx-number-stepper > div button:disabled + span{font-family:var(--bx-title-font)}.bx-number-stepper input[type=range]{display:block;margin:8px 0 2px auto;min-width:180px;width:100%;color:#959595 !important}.bx-number-stepper input[type=range]:disabled,.bx-number-stepper button:disabled{display:none}.bx-number-stepper[data-disabled=true] input[type=range],.bx-number-stepper[disabled=true] input[type=range],.bx-number-stepper[data-disabled=true] button,.bx-number-stepper[disabled=true] button{display:none}.bx-dual-number-stepper > span{display:block;font-family:var(--bx-monospaced-font);font-size:13px;white-space:pre;margin:0 4px;text-align:center}.bx-dual-number-stepper > div input[type=range]{display:block;width:100%;min-width:180px;background:transparent;color:#959595 !important;appearance:none;padding:8px 0}.bx-dual-number-stepper > div input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(90deg,#fff var(--from),var(--bx-primary-button-color) var(--from) var(--to),#fff var(--to) 100%);height:8px;border-radius:2px}.bx-dual-number-stepper > div input[type=range]::-moz-range-track{background:linear-gradient(90deg,#fff var(--from),var(--bx-primary-button-color) var(--from) var(--to),#fff var(--to) 100%);height:8px;border-radius:2px}.bx-dual-number-stepper > div input[type=range]::-webkit-slider-thumb{margin-top:-4px;appearance:none;width:4px;height:16px;background:#00b85f;border:none;border-radius:2px}.bx-dual-number-stepper > div input[type=range]::-moz-range-thumb{margin-top:-4px;appearance:none;width:4px;height:16px;background:#00b85f;border:none;border-radius:2px}.bx-dual-number-stepper > div input[type=range]:hover::-webkit-slider-runnable-track,.bx-dual-number-stepper > div input[type=range].bx-dual-number-stepper > div input[type=range]:active::-webkit-slider-runnable-track,.bx-dual-number-stepper > div input[type=range]:focus::-webkit-slider-runnable-track{background:linear-gradient(90deg,#fff var(--from),#006635 var(--from) var(--to),#fff var(--to) 100%)}.bx-dual-number-stepper > div input[type=range]:hover::-moz-range-track,.bx-dual-number-stepper > div input[type=range].bx-dual-number-stepper > div input[type=range]:active::-moz-range-track,.bx-dual-number-stepper > div input[type=range]:focus::-moz-range-track{background:linear-gradient(90deg,#fff var(--from),#006635 var(--from) var(--to),#fff var(--to) 100%)}.bx-dual-number-stepper > div input[type=range]:hover::-webkit-slider-thumb,.bx-dual-number-stepper > div input[type=range].bx-dual-number-stepper > div input[type=range]:active::-webkit-slider-thumb,.bx-dual-number-stepper > div input[type=range]:focus::-webkit-slider-thumb{background:#fb3232}.bx-dual-number-stepper > div input[type=range]:hover::-moz-range-thumb,.bx-dual-number-stepper > div input[type=range].bx-dual-number-stepper > div input[type=range]:active::-moz-range-thumb,.bx-dual-number-stepper > div input[type=range]:focus::-moz-range-thumb{background:#fb3232}.bx-dual-number-stepper[data-disabled=true] input[type=range],.bx-dual-number-stepper[disabled=true] input[type=range]{display:none}#bx-game-bar{z-index:var(--bx-game-bar-z-index);position:fixed;bottom:0;width:40px;height:90px;overflow:visible;cursor:pointer}#bx-game-bar > svg{display:none;pointer-events:none;position:absolute;height:28px;margin-top:16px}@media (hover:hover){#bx-game-bar:hover > svg{display:block}}#bx-game-bar .bx-game-bar-container{opacity:0;position:absolute;display:flex;overflow:hidden;background:rgba(26,27,30,0.91);box-shadow:0 0 6px #1c1c1c;transition:opacity .1s ease-in}#bx-game-bar .bx-game-bar-container.bx-show{opacity:.9}#bx-game-bar .bx-game-bar-container.bx-show + svg{display:none !important}#bx-game-bar .bx-game-bar-container.bx-hide{opacity:0;pointer-events:none}#bx-game-bar .bx-game-bar-container button{width:60px;height:60px;border-radius:0}#bx-game-bar .bx-game-bar-container button svg{width:28px;height:28px;transition:transform .08s ease 0s}#bx-game-bar .bx-game-bar-container button:hover{border-radius:0}#bx-game-bar .bx-game-bar-container button:active svg{transform:scale(.75)}#bx-game-bar .bx-game-bar-container button.bx-activated{background-color:#fff}#bx-game-bar .bx-game-bar-container button.bx-activated svg{filter:invert(1)}#bx-game-bar .bx-game-bar-container div[data-activated] button{display:none}#bx-game-bar .bx-game-bar-container div[data-activated=\'false\'] button:first-of-type{display:block}#bx-game-bar .bx-game-bar-container div[data-activated=\'true\'] button:last-of-type{display:block}#bx-game-bar[data-position="bottom-left"]{left:0;direction:ltr}#bx-game-bar[data-position="bottom-left"] .bx-game-bar-container{border-radius:0 10px 10px 0}#bx-game-bar[data-position="bottom-right"]{right:0;direction:rtl}#bx-game-bar[data-position="bottom-right"] .bx-game-bar-container{direction:ltr;border-radius:10px 0 0 10px}.bx-badges{margin-left:0;user-select:none;-webkit-user-select:none}.bx-badge{border:none;display:inline-block;line-height:24px;color:#fff;font-family:var(--bx-title-font-semibold);font-size:14px;font-weight:400;margin:0 8px 8px 0;box-shadow:0 0 6px #000;border-radius:4px}.bx-badge-name{background-color:#2d3036;border-radius:4px 0 0 4px}.bx-badge-name svg{width:16px;height:16px}.bx-badge-value{background-color:#808080;border-radius:0 4px 4px 0}.bx-badge-name,.bx-badge-value{display:inline-block;padding:0 8px;line-height:30px;vertical-align:bottom}.bx-badge-battery[data-charging=true] span:first-of-type::after{content:\' âš¡ï¸\'}div[class^=StreamMenu-module__container] .bx-badges{position:absolute;max-width:500px}#gamepass-dialog-root .bx-badges{position:fixed;top:60px;left:460px;max-width:500px}@media (min-width:568px) and (max-height:480px){#gamepass-dialog-root .bx-badges{position:unset;top:unset;left:unset;margin:8px 0}}.bx-stats-bar{display:flex;flex-direction:row;gap:8px;user-select:none;-webkit-user-select:none;position:fixed;top:0;background-color:#000;color:#fff;font-family:var(--bx-monospaced-font);font-size:.9rem;padding-left:8px;z-index:var(--bx-stats-bar-z-index);text-wrap:nowrap}.bx-stats-bar[data-stats*="[time]"] > .bx-stat-time,.bx-stats-bar[data-stats*="[play]"] > .bx-stat-play,.bx-stats-bar[data-stats*="[batt]"] > .bx-stat-batt,.bx-stats-bar[data-stats*="[fps]"] > .bx-stat-fps,.bx-stats-bar[data-stats*="[ping]"] > .bx-stat-ping,.bx-stats-bar[data-stats*="[jit]"] > .bx-stat-jit,.bx-stats-bar[data-stats*="[btr]"] > .bx-stat-btr,.bx-stats-bar[data-stats*="[dt]"] > .bx-stat-dt,.bx-stats-bar[data-stats*="[pl]"] > .bx-stat-pl,.bx-stats-bar[data-stats*="[fl]"] > .bx-stat-fl,.bx-stats-bar[data-stats*="[dl]"] > .bx-stat-dl,.bx-stats-bar[data-stats*="[ul]"] > .bx-stat-ul{display:inline-flex;align-items:baseline}.bx-stats-bar[data-stats$="[time]"] > .bx-stat-time,.bx-stats-bar[data-stats$="[play]"] > .bx-stat-play,.bx-stats-bar[data-stats$="[batt]"] > .bx-stat-batt,.bx-stats-bar[data-stats$="[fps]"] > .bx-stat-fps,.bx-stats-bar[data-stats$="[ping]"] > .bx-stat-ping,.bx-stats-bar[data-stats$="[jit]"] > .bx-stat-jit,.bx-stats-bar[data-stats$="[btr]"] > .bx-stat-btr,.bx-stats-bar[data-stats$="[dt]"] > .bx-stat-dt,.bx-stats-bar[data-stats$="[pl]"] > .bx-stat-pl,.bx-stats-bar[data-stats$="[fl]"] > .bx-stat-fl,.bx-stats-bar[data-stats$="[dl]"] > .bx-stat-dl,.bx-stats-bar[data-stats$="[ul]"] > .bx-stat-ul{border-right:none}.bx-stats-bar::before{display:none;content:\'ðŸ‘€\';vertical-align:middle;margin-right:8px}.bx-stats-bar[data-display=glancing]::before{display:inline-block}.bx-stats-bar[data-position=top-left]{left:0;border-radius:0 0 4px 0}.bx-stats-bar[data-position=top-right]{right:0;border-radius:0 0 0 4px}.bx-stats-bar[data-position=top-center]{transform:translate(-50%,0);left:50%;border-radius:0 0 4px 4px}.bx-stats-bar[data-shadow=true]{background:none;filter:drop-shadow(1px 0 0 rgba(0,0,0,0.941)) drop-shadow(-1px 0 0 rgba(0,0,0,0.941)) drop-shadow(0 1px 0 rgba(0,0,0,0.941)) drop-shadow(0 -1px 0 rgba(0,0,0,0.941))}.bx-stats-bar > div{display:none;border-right:1px solid #fff;padding-right:8px}.bx-stats-bar label{margin:0 8px 0 0;font-family:var(--bx-title-font);font-size:70%;font-weight:bold;vertical-align:middle;cursor:help}.bx-stats-bar span{display:inline-block;text-align:right;vertical-align:middle;white-space:pre}.bx-stats-bar span[data-grade=good]{color:#6bffff}.bx-stats-bar span[data-grade=ok]{color:#fff16b}.bx-stats-bar span[data-grade=bad]{color:#ff5f5f}.bx-mkb-settings{display:flex;flex-direction:column;flex:1;padding-bottom:10px;overflow:hidden}.bx-mkb-pointer-lock-msg{user-select:none;-webkit-user-select:none;position:fixed;left:50%;bottom:40px;transform:translateX(-50%);margin:auto;background:#151515;z-index:var(--bx-mkb-pointer-lock-msg-z-index);color:#fff;font-weight:400;font-family:"Segoe UI",Arial,Helvetica,sans-serif;font-size:1.3rem;padding:12px;border-radius:8px;align-items:center;box-shadow:0 0 6px #000;min-width:300px;opacity:.9;display:flex;flex-direction:column;gap:10px}.bx-mkb-pointer-lock-msg:hover{opacity:1}.bx-mkb-pointer-lock-msg > p{margin:0;width:100%;font-size:22px;margin-bottom:4px;font-weight:bold;text-align:left}.bx-mkb-pointer-lock-msg > div{width:100%;display:flex;flex-direction:row;gap:10px}.bx-mkb-pointer-lock-msg > div button:first-of-type{flex-shrink:1}.bx-mkb-pointer-lock-msg > div button:last-of-type{flex-grow:1}.bx-mkb-key-row{display:flex;margin-bottom:10px;align-items:center;gap:20px}.bx-mkb-key-row label{margin-bottom:0;font-family:var(--bx-promptfont-font);font-size:32px;text-align:center}.bx-mkb-settings.bx-editing .bx-mkb-key-row button{background:#393939;border-radius:4px;border:none}.bx-mkb-settings.bx-editing .bx-mkb-key-row button:hover{background:#333;cursor:pointer}.bx-mkb-action-buttons > div{text-align:right;display:none}.bx-mkb-action-buttons button{margin-left:8px}.bx-mkb-settings:not(.bx-editing) .bx-mkb-action-buttons > div:first-child{display:block}.bx-mkb-settings.bx-editing .bx-mkb-action-buttons > div:last-child{display:block}.bx-mkb-note{display:block;margin:0 0 10px;font-size:12px;text-align:center}button.bx-binding-button{flex:1;min-height:38px;border:none;border-radius:4px;font-size:14px;color:#fff;display:flex;align-items:center;align-self:center;padding:0 6px}button.bx-binding-button:disabled{background:#131416;padding:0 8px}button.bx-binding-button:not(:disabled){border:2px solid transparent;border-top:none;border-bottom:4px solid #252525;background:#3b3b3b;cursor:pointer}button.bx-binding-button:not(:disabled):hover,button.bx-binding-button:not(:disabled).bx-focusable:focus{background:#20b217;border-bottom-color:#186c13}button.bx-binding-button:not(:disabled):active{background:#16900f;border-bottom:3px solid #0c4e08;border-left-width:2px;border-right-width:2px}button.bx-binding-button:not(:disabled).bx-focusable:focus::after{top:-6px;left:-8px;right:-8px;bottom:-10px}.bx-settings-row .bx-binding-button-wrapper button.bx-binding-button{min-width:60px}.bx-controller-customizations-container .bx-btn-detect{display:block;margin-bottom:20px}.bx-controller-customizations-container .bx-btn-detect.bx-monospaced{background:none;font-weight:bold;font-size:12px}.bx-controller-customizations-container .bx-buttons-grid{display:grid;grid-template-columns:auto auto;column-gap:20px;row-gap:10px;margin-bottom:20px}.bx-controller-key-row{display:flex;align-items:stretch}.bx-controller-key-row > label{margin-bottom:0;font-family:var(--bx-promptfont-font);font-size:32px;text-align:center;min-width:50px;flex-shrink:0;display:flex;align-self:center}.bx-controller-key-row > label::after{content:\'â¯\';margin:0 12px;font-size:16px;align-self:center}.bx-controller-key-row .bx-select{width:100% !important}.bx-controller-key-row .bx-select > div{min-width:50px}.bx-controller-key-row .bx-select label{font-family:var(--bx-promptfont-font),var(--bx-normal-font);font-size:32px;text-align:center;margin-bottom:6px;height:40px;line-height:40px}.bx-controller-key-row:hover > label{color:#ffe64b}.bx-controller-key-row:hover > label::after{color:#fff}.bx-controller-customization-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.bx-controller-customization-summary span{font-family:var(--bx-promptfont);font-size:24px;border-radius:6px;background:#131313;color:#fff;display:inline-block;padding:2px;text-align:center}.bx-product-details-icons{padding:8px;border-radius:4px}.bx-product-details-icons svg{margin-right:8px}.bx-product-details-buttons{display:flex;gap:10px;flex-direction:row}.bx-product-details-buttons button{max-width:max-content;margin:10px 0 0 0;display:flex}@media (min-width:568px) and (max-height:480px){.bx-product-details-buttons{flex-direction:column}.bx-product-details-buttons button{margin:8px 0 0 10px}}',
    PREF_HIDE_SECTIONS = getGlobalPref("ui.hideSections"),
    selectorToHide = [];
  if (PREF_HIDE_SECTIONS.includes("news")) selectorToHide.push("#BodyContent > div[class*=CarouselRow-module]");
  if (getGlobalPref("block.features").includes("byog") || getGlobalPref("ui.hideSections").includes("byog")) selectorToHide.push("#BodyContent > div[class*=ByogRow-module__container___]");
  if (PREF_HIDE_SECTIONS.includes("all-games")) selectorToHide.push("#BodyContent div[class*=AllGamesRow-module__gridContainer]"), selectorToHide.push("#BodyContent div[class*=AllGamesRow-module__rowHeader]");
  if (PREF_HIDE_SECTIONS.includes("most-popular")) selectorToHide.push('#BodyContent div[class*=HomePage-module__bottomSpacing]:has(a[href="/play/gallery/popular"])');
  if (PREF_HIDE_SECTIONS.includes("touch")) selectorToHide.push('#BodyContent div[class*=HomePage-module__bottomSpacing]:has(a[href="/play/gallery/touch"])');
  if (PREF_HIDE_SECTIONS.includes("recently-added")) selectorToHide.push('#BodyContent div[class*=HomePage-module__bottomSpacing]:has(a[href="/play/gallery/recently-added"])');
  if (PREF_HIDE_SECTIONS.includes("genres")) selectorToHide.push("#BodyContent div[class*=HomePage-module__genresRow]");
  if (containsAll(PREF_HIDE_SECTIONS, ["recently-added", "leaving-soon", "genres", "all-games"])) selectorToHide.push("#BodyContent div[class*=GamePassPromoSection-module__container]");
  if (getGlobalPref("block.features").includes("friends")) selectorToHide.push("#gamepass-dialog-root div[class^=AchievementsPreview-module__container] + button[class*=HomeLandingPage-module__button]");
  if (selectorToHide) css += selectorToHide.join(",") + "{ display: none; }";
  if (getGlobalPref("ui.theme") === "dark-oled") css += 'body[data-theme=dark]{--gds-containerSolidAppBackground:#000 !important}div[aria-hidden=true][class^=BackgroundImageAbsoluteContainer][class*=ProductDetailPage-module__backgroundImageGradient]:after{background:radial-gradient(ellipse 100% 100% at 50% 0,rgba(21,21,23,0.549) 0,rgba(26,27,30,0.651) 32%,#000 100%) !important}a[href="/play/gallery/all-games"][class*=AllGamesRow-module__seeAllCloudGames]{background:none !important}';
  if (getGlobalPref("ui.reduceAnimations")) css += "div[class^=GameCard-module__gameTitleInnerWrapper],div[class^=ScrollArrows-module],div[class^=ContextMenu-module__][class*=Dropdown-module__dropdownWrapper]{animation:none !important;transition:none !important}";
  if (getGlobalPref("ui.systemMenu.hideHandle")) css += "#StreamHud div[class^=Grip-module__container]{visibility:hidden}@media (hover:hover){#StreamHud button[class^=GripHandle-module__container]:hover div[class^=Grip-module__container]{visibility:visible}}#StreamHud button[class^=GripHandle-module__container][aria-expanded=true] div[class^=Grip-module__container]{visibility:visible}#StreamHud button[class^=GripHandle-module__container][aria-expanded=false]{background-color:transparent !important}#StreamHud div[class^=StreamHUD-module__buttonsContainer]{padding:0 !important}";
  if (css += "#game-stream div[class*=StreamMenu-module__menu]{min-width:100vw !important}", getGlobalPref("ui.streamMenu.simplify")) css += "#game-stream div[class*=Menu-module__scrollable]{--bxStreamMenuItemSize:80px;--streamMenuItemSize:calc(var(--bxStreamMenuItemSize) + 40px) !important}.bx-badges{top:calc(var(--streamMenuItemSize) - 20px)}body[data-media-type=tv] .bx-badges{top:calc(var(--streamMenuItemSize) - 10px) !important}#game-stream button[class*=MenuItem-module__container]{min-width:auto !important;min-height:auto !important;width:var(--bxStreamMenuItemSize) !important;height:var(--bxStreamMenuItemSize) !important}#game-stream div[class*=MenuItem-module__label]{display:none !important}#game-stream svg[class*=MenuItem-module__icon]{width:36px;height:100% !important;padding:0 !important;margin:0 !important}";else css += "body[data-media-type=tv] .bx-badges{top:calc(var(--streamMenuItemSize) + 30px)}body:not([data-media-type=tv]) .bx-badges{top:calc(var(--streamMenuItemSize) + 20px)}body:not([data-media-type=tv]) button[class*=MenuItem-module__container]{min-width:auto !important;width:100px !important}body:not([data-media-type=tv]) button[class*=MenuItem-module__container]:nth-child(n+2){margin-left:10px !important}body:not([data-media-type=tv]) div[class*=MenuItem-module__label]{margin-left:8px !important;margin-right:8px !important}";
  if (getGlobalPref("ui.hideScrollbar")) css += "html{scrollbar-width:none}body::-webkit-scrollbar{display:none}";
  var $style = CE("style", !1, css);
  document.documentElement.appendChild($style);
}
function preloadFonts() {
  var _document$querySelect7;
  var $link = CE("link", {
    rel: "preload",
    href: "https://redphx.github.io/better-xcloud/fonts/promptfont.otf",
    as: "font",
    type: "font/otf",
    crossorigin: ""
  });
  (_document$querySelect7 = document.querySelector("head")) === null || _document$querySelect7 === void 0 || _document$querySelect7.appendChild($link);
}
class MouseCursorHider {
  constructor() {
    _defineProperty(this, "timeoutId", void 0);
    _defineProperty(this, "isCursorVisible", !0);
    _defineProperty(this, "onMouseMove", e => {
      !this.isCursorVisible && this.show(), this.timeoutId && clearTimeout(this.timeoutId), this.timeoutId = window.setTimeout(this.hide, 3000);
    });
  }
  static getInstance() {
    if (typeof MouseCursorHider.instance === "undefined") if (!getGlobalPref("mkb.enabled") && getGlobalPref("mkb.cursor.hideIdle")) MouseCursorHider.instance = new MouseCursorHider();else MouseCursorHider.instance = null;
    return MouseCursorHider.instance;
  }
  show() {
    document.body && (document.body.style.cursor = "unset"), this.isCursorVisible = !0;
  }
  hide() {
    document.body && (document.body.style.cursor = "none"), this.timeoutId = null, this.isCursorVisible = !1;
  }
  start() {
    this.show(), document.addEventListener("mousemove", this.onMouseMove);
  }
  stop() {
    this.timeoutId && clearTimeout(this.timeoutId), this.timeoutId = null, document.removeEventListener("mousemove", this.onMouseMove), this.show();
  }
}
_defineProperty(MouseCursorHider, "instance", void 0);
function patchHistoryMethod(type) {
  var orig = window.history[type];
  return function () {
    for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
      args[_key4] = arguments[_key4];
    }
    return BxEvent.dispatch(window, BxEvent.POPSTATE, {
      arguments: args
    }), orig.apply(this, arguments);
  };
}
function onHistoryChanged(e) {
  if (e && e.arguments && e.arguments[0] && e.arguments[0].origin === "better-xcloud") return;
  NavigationDialogManager.getInstance().hide(), LoadingScreen.reset(), BxEventBus.Stream.emit("state.stopped", {});
}
function setCodecPreferences(sdp, preferredCodec) {
  var h264Pattern = /a=fmtp:(\d+).*profile-level-id=([0-9a-f]{6})/g,
    profilePrefix = preferredCodec === "high" ? "4d" : preferredCodec === "low" ? "420" : "42e",
    preferredCodecIds = [],
    matches = sdp.matchAll(h264Pattern) || [];
  var _iterator44 = _createForOfIteratorHelper(matches),
    _step44;
  try {
    for (_iterator44.s(); !(_step44 = _iterator44.n()).done;) {
      var _match5 = _step44.value;
      var id = _match5[1];
      if (_match5[2].startsWith(profilePrefix)) preferredCodecIds.push(id);
    }
  } catch (err) {
    _iterator44.e(err);
  } finally {
    _iterator44.f();
  }
  if (!preferredCodecIds.length) return sdp;
  var lines = sdp.split(`\r
`);
  for (var lineIndex = 0; lineIndex < lines.length; lineIndex++) {
    var line = lines[lineIndex];
    if (!line.startsWith("m=video")) continue;
    var tmp = line.trim().split(" "),
      ids = tmp.slice(3);
    ids = ids.filter(item2 => !preferredCodecIds.includes(item2)), ids = preferredCodecIds.concat(ids), lines[lineIndex] = tmp.slice(0, 3).concat(ids).join(" ");
    break;
  }
  return lines.join(`\r
`);
}
function patchSdpBitrate(sdp, video, audio) {
  var lines = sdp.split(`\r
`),
    mediaSet = new Set();
  !!video && mediaSet.add("video"), !!audio && mediaSet.add("audio");
  var bitrate = {
    video,
    audio
  };
  for (var lineNumber = 0; lineNumber < lines.length; lineNumber++) {
    var media = "",
      line = lines[lineNumber];
    if (!line.startsWith("m=")) continue;
    var _iterator45 = _createForOfIteratorHelper(mediaSet),
      _step45;
    try {
      for (_iterator45.s(); !(_step45 = _iterator45.n()).done;) {
        var m = _step45.value;
        if (line.startsWith(`m=${m}`)) {
          media = m, mediaSet.delete(media);
          break;
        }
      }
    } catch (err) {
      _iterator45.e(err);
    } finally {
      _iterator45.f();
    }
    if (!media) continue;
    var bLine = `b=AS:${bitrate[media]}`;
    while (lineNumber++, lineNumber < lines.length) {
      if (line = lines[lineNumber], line.startsWith("i=") || line.startsWith("c=")) continue;
      if (line.startsWith("b=AS:")) {
        lines[lineNumber] = bLine;
        break;
      }
      if (line.startsWith("m=")) {
        lines.splice(lineNumber, 0, bLine);
        break;
      }
    }
  }
  return lines.join(`\r
`);
}
class WebGL2Player extends BaseCanvasPlayer {
  constructor($video) {
    super("webgl2", $video, "WebGL2Player");
    _defineProperty(this, "gl", null);
    _defineProperty(this, "resources", []);
    _defineProperty(this, "program", null);
  }
  updateCanvas() {
    console.log("updateCanvas", this.options);
    var gl = this.gl,
      program = this.program,
      filterId = this.toFilterId(this.options.processing);
    gl.uniform2f(gl.getUniformLocation(program, "iResolution"), this.$canvas.width, this.$canvas.height), gl.uniform1i(gl.getUniformLocation(program, "filterId"), filterId), gl.uniform1i(gl.getUniformLocation(program, "qualityMode"), this.options.processingMode === "quality" ? 1 : 0), gl.uniform1f(gl.getUniformLocation(program, "sharpenFactor"), this.options.sharpness / (this.options.processingMode === "quality" ? 1 : 1.2)), gl.uniform1f(gl.getUniformLocation(program, "brightness"), this.options.brightness / 100), gl.uniform1f(gl.getUniformLocation(program, "contrast"), this.options.contrast / 100), gl.uniform1f(gl.getUniformLocation(program, "saturation"), this.options.saturation / 100);
  }
  updateFrame() {
    var gl = this.gl;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, this.$video), gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  setupShaders() {
    var _this46 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee74() {
      var gl, vShader, fShader, program, buffer, texture;
      return _regenerator().w(function (_context74) {
        while (1) switch (_context74.n) {
          case 0:
            gl = _this46.$canvas.getContext("webgl2", {
              isBx: !0,
              antialias: !0,
              alpha: !1,
              depth: !1,
              preserveDrawingBuffer: !1,
              stencil: !1,
              powerPreference: getStreamPref("video.player.powerPreference")
            });
            _this46.gl = gl, gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferWidth);
            vShader = gl.createShader(gl.VERTEX_SHADER);
            gl.shaderSource(vShader, `#version 300 es
in vec4 position;void main() {gl_Position = position;}`), gl.compileShader(vShader);
            fShader = gl.createShader(gl.FRAGMENT_SHADER);
            gl.shaderSource(fShader, `#version 300 es
precision mediump float;uniform sampler2D data;uniform vec2 iResolution;const int FILTER_UNSHARP_MASKING = 1;const int FILTER_CAS = 2;const float CAS_CONTRAST_PEAK = 0.8 * -3.0 + 8.0;const vec3 LUMINOSITY_FACTOR = vec3(0.299, 0.587, 0.114);uniform int filterId;uniform bool qualityMode;uniform float sharpenFactor;uniform float brightness;uniform float contrast;uniform float saturation;out vec4 fragColor;vec3 clarityBoost(sampler2D tex, vec2 coord, vec3 e) {vec2 texelSize = 1.0 / iResolution.xy;vec3 b = texture(tex, coord + texelSize * vec2(0, 1)).rgb;vec3 d = texture(tex, coord + texelSize * vec2(-1, 0)).rgb;vec3 f = texture(tex, coord + texelSize * vec2(1, 0)).rgb;vec3 h = texture(tex, coord + texelSize * vec2(0, -1)).rgb;vec3 a;vec3 c;vec3 g;vec3 i;if (filterId == FILTER_UNSHARP_MASKING || qualityMode) {a = texture(tex, coord + texelSize * vec2(-1, 1)).rgb;c = texture(tex, coord + texelSize * vec2(1, 1)).rgb;g = texture(tex, coord + texelSize * vec2(-1, -1)).rgb;i = texture(tex, coord + texelSize * vec2(1, -1)).rgb;}if (filterId == FILTER_UNSHARP_MASKING) {vec3 gaussianBlur = (a + c + g + i) * 1.0 + (b + d + f + h) * 2.0 + e * 4.0;gaussianBlur /= 16.0;return e + (e - gaussianBlur) * sharpenFactor / 3.0;}vec3 minRgb = min(min(min(d, e), min(f, b)), h);vec3 maxRgb = max(max(max(d, e), max(f, b)), h);if (qualityMode) {minRgb += min(min(a, c), min(g, i));maxRgb += max(max(a, c), max(g, i));}vec3 reciprocalMaxRgb = 1.0 / maxRgb;vec3 amplifyRgb = clamp(min(minRgb, 2.0 - maxRgb) * reciprocalMaxRgb, 0.0, 1.0);amplifyRgb = inversesqrt(amplifyRgb);vec3 weightRgb = -(1.0 / (amplifyRgb * CAS_CONTRAST_PEAK));vec3 reciprocalWeightRgb = 1.0 / (4.0 * weightRgb + 1.0);vec3 window = b + d + f + h;vec3 outColor = clamp((window * weightRgb + e) * reciprocalWeightRgb, 0.0, 1.0);return mix(e, outColor, sharpenFactor / 2.0);}void main() {vec2 uv = gl_FragCoord.xy / iResolution.xy;vec3 color = texture(data, uv).rgb;if (sharpenFactor > 0.0) {color = clarityBoost(data, uv, color);}color = mix(vec3(dot(color, LUMINOSITY_FACTOR)), color, saturation);color = contrast * (color - 0.5) + 0.5;color = brightness * color;fragColor = vec4(color, 1.0);}`), gl.compileShader(fShader);
            program = gl.createProgram();
            if (_this46.program = program, gl.attachShader(program, vShader), gl.attachShader(program, fShader), gl.linkProgram(program), gl.useProgram(program), !gl.getProgramParameter(program, gl.LINK_STATUS)) console.error(`Link failed: ${gl.getProgramInfoLog(program)}`), console.error(`vs info-log: ${gl.getShaderInfoLog(vShader)}`), console.error(`fs info-log: ${gl.getShaderInfoLog(fShader)}`);
            _this46.updateCanvas();
            buffer = gl.createBuffer();
            _this46.resources.push(buffer), gl.bindBuffer(gl.ARRAY_BUFFER, buffer), gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW), gl.enableVertexAttribArray(0), gl.vertexAttribPointer(0, 2, gl.FLOAT, !1, 0, 0);
            texture = gl.createTexture();
            _this46.resources.push(texture), gl.bindTexture(gl.TEXTURE_2D, texture), gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !0), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR), gl.uniform1i(gl.getUniformLocation(program, "data"), 0), gl.activeTexture(gl.TEXTURE0);
          case 1:
            return _context74.a(2);
        }
      }, _callee74);
    }))();
  }
  destroy() {
    var _gl$getExtension;
    super.destroy();
    var gl = this.gl;
    if (!gl) return;
    (_gl$getExtension = gl.getExtension("WEBGL_lose_context")) !== null && _gl$getExtension !== void 0 && _gl$getExtension.loseContext(), gl.useProgram(null);
    var _iterator46 = _createForOfIteratorHelper(this.resources),
      _step46;
    try {
      for (_iterator46.s(); !(_step46 = _iterator46.n()).done;) {
        var resource = _step46.value;
        if (resource instanceof WebGLProgram) gl.deleteProgram(resource);else if (resource instanceof WebGLShader) gl.deleteShader(resource);else if (resource instanceof WebGLTexture) gl.deleteTexture(resource);else if (resource instanceof WebGLBuffer) gl.deleteBuffer(resource);
      }
    } catch (err) {
      _iterator46.e(err);
    } finally {
      _iterator46.f();
    }
    this.gl = null;
  }
  refreshPlayer() {
    this.updateCanvas();
  }
}
class VideoPlayer extends BaseStreamPlayer {
  constructor($video, logTag) {
    super("default", "video", $video, logTag);
    _defineProperty(this, "$videoCss", void 0);
    _defineProperty(this, "$usmMatrix", void 0);
  }
  init() {
    super.init();
    var xmlns = "http://www.w3.org/2000/svg",
      $svg = CE("svg", {
        id: "bx-video-filters",
        class: "bx-gone",
        xmlns
      }, CE("defs", {
        xmlns: "http://www.w3.org/2000/svg"
      }, CE("filter", {
        id: "bx-filter-usm",
        xmlns
      }, this.$usmMatrix = CE("feConvolveMatrix", {
        id: "bx-filter-usm-matrix",
        order: "3",
        xmlns
      }))));
    this.$videoCss = CE("style", {
      id: "bx-video-css"
    });
    var $fragment = document.createDocumentFragment();
    $fragment.append(this.$videoCss, $svg), document.documentElement.appendChild($fragment);
  }
  setupRendering() {}
  forceDrawFrame() {}
  updateCanvas() {}
  refreshPlayer() {
    var filters = this.getVideoPlayerFilterStyle(),
      videoCss = "";
    if (filters) videoCss += `filter: ${filters} !important;`;
    if (getGlobalPref("screenshot.applyFilters")) ScreenshotManager.getInstance().updateCanvasFilters(filters);
    var css = "";
    if (videoCss) css = `#game-stream video { ${videoCss} }`;
    this.$videoCss.textContent = css;
  }
  clearFilters() {
    this.$videoCss.textContent = "";
  }
  getVideoPlayerFilterStyle() {
    var filters = [],
      sharpness = this.options.sharpness || 0;
    if (this.options.processing === "usm" && sharpness != 0) {
      var _this$$usmMatrix;
      var matrix = `0 -1 0 -1 ${(7 - (sharpness / 2 - 1) * 0.5).toFixed(1)} -1 0 -1 0`;
      (_this$$usmMatrix = this.$usmMatrix) !== null && _this$$usmMatrix !== void 0 && _this$$usmMatrix.setAttributeNS(null, "kernelMatrix", matrix), filters.push("url(#bx-filter-usm)");
    }
    var saturation = this.options.saturation || 100;
    if (saturation != 100) filters.push(`saturate(${saturation}%)`);
    var contrast = this.options.contrast || 100;
    if (contrast != 100) filters.push(`contrast(${contrast}%)`);
    var brightness = this.options.brightness || 100;
    if (brightness != 100) filters.push(`brightness(${brightness}%)`);
    return filters.join(" ");
  }
}
class StreamPlayerManager {
  constructor() {
    _defineProperty(this, "$video", void 0);
    _defineProperty(this, "videoPlayer", void 0);
    _defineProperty(this, "canvasPlayer", void 0);
    _defineProperty(this, "playerType", "default");
  }
  setVideoElement($video) {
    this.$video = $video, this.videoPlayer = new VideoPlayer($video, "VideoPlayer"), this.videoPlayer.init();
  }
  resizePlayer() {
    var _STATES$currentStream8;
    var PREF_RATIO = getStreamPref("video.ratio"),
      $video = this.$video,
      isNativeTouchGame = (_STATES$currentStream8 = STATES.currentStream.titleInfo) === null || _STATES$currentStream8 === void 0 ? void 0 : _STATES$currentStream8.details.hasNativeTouchSupport,
      targetWidth,
      targetHeight,
      targetObjectFit;
    if (PREF_RATIO.includes(":")) {
      var tmp = PREF_RATIO.split(":"),
        videoRatio = parseFloat(tmp[0]) / parseFloat(tmp[1]),
        width = 0,
        height = 0,
        parentRect = $video.parentElement.getBoundingClientRect();
      if (parentRect.width / parentRect.height > videoRatio) height = parentRect.height, width = height * videoRatio;else width = parentRect.width, height = width / videoRatio;
      width = Math.ceil(Math.min(parentRect.width, width)), height = Math.ceil(Math.min(parentRect.height, height)), $video.dataset.width = width.toString(), $video.dataset.height = height.toString();
      var $parent = $video.parentElement,
        position = getStreamPref("video.position");
      if ($parent.style.removeProperty("padding-top"), $parent.dataset.position = position, position === "top-half" || position === "bottom-half") {
        var padding = Math.floor((window.innerHeight - height) / 4);
        if (padding > 0) {
          if (position === "bottom-half") padding *= 3;
          $parent.style.paddingTop = padding + "px";
        }
      }
      targetWidth = `${width}px`, targetHeight = `${height}px`, targetObjectFit = PREF_RATIO === "16:9" ? "contain" : "fill";
    } else targetWidth = "100%", targetHeight = "100%", targetObjectFit = PREF_RATIO, $video.dataset.width = window.innerWidth.toString(), $video.dataset.height = window.innerHeight.toString();
    if ($video.style.width = targetWidth, $video.style.height = targetHeight, $video.style.objectFit = targetObjectFit, this.canvasPlayer) {
      var $canvas = this.canvasPlayer.getCanvas();
      $canvas.style.width = targetWidth, $canvas.style.height = targetHeight, $canvas.style.objectFit = targetObjectFit, $video.dispatchEvent(new Event("resize"));
    }
    if (isNativeTouchGame && this.playerType !== "default") window.BX_EXPOSED.streamSession.updateDimensions();
  }
  switchPlayerType(type) {
    var refreshPlayer = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    if (this.playerType !== type) {
      var videoClass = BX_FLAGS.DeviceInfo.deviceType === "android-tv" ? "bx-pixel" : "bx-gone";
      if (this.cleanUpCanvasPlayer(), type === "default") this.$video.classList.remove(videoClass);else {
        if (BX_FLAGS.EnableWebGPURenderer && type === "webgpu") this.canvasPlayer = new WebGPUPlayer(this.$video);else this.canvasPlayer = new WebGL2Player(this.$video);
        this.canvasPlayer.init(), this.videoPlayer.clearFilters(), this.$video.classList.add(videoClass);
      }
      this.playerType = type;
    }
    refreshPlayer && this.refreshPlayer();
  }
  updateOptions(options) {
    var refreshPlayer = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    (this.canvasPlayer || this.videoPlayer).updateOptions(options, refreshPlayer);
  }
  getPlayerElement(elementType) {
    var _this$canvasPlayer;
    if (typeof elementType === "undefined") elementType = this.playerType === "default" ? "video" : "canvas";
    if (elementType !== "video") return (_this$canvasPlayer = this.canvasPlayer) === null || _this$canvasPlayer === void 0 ? void 0 : _this$canvasPlayer.getCanvas();
    return this.$video;
  }
  getCanvasPlayer() {
    return this.canvasPlayer;
  }
  refreshPlayer() {
    var _this$canvasPlayer2;
    if (this.playerType === "default") this.videoPlayer.refreshPlayer();else ScreenshotManager.getInstance().updateCanvasFilters("none"), (_this$canvasPlayer2 = this.canvasPlayer) === null || _this$canvasPlayer2 === void 0 ? void 0 : _this$canvasPlayer2.refreshPlayer();
    this.resizePlayer();
  }
  getVideoPlayerFilterStyle() {
    throw new Error("Method not implemented.");
  }
  cleanUpCanvasPlayer() {
    var _this$canvasPlayer3;
    (_this$canvasPlayer3 = this.canvasPlayer) !== null && _this$canvasPlayer3 !== void 0 && _this$canvasPlayer3.destroy(), this.canvasPlayer = null;
  }
  destroy() {
    this.cleanUpCanvasPlayer();
  }
}
_StreamPlayerManager = StreamPlayerManager;
_defineProperty(StreamPlayerManager, "instance", void 0);
_defineProperty(StreamPlayerManager, "getInstance", () => {
  var _StreamPlayerManager$;
  return (_StreamPlayerManager$ = _StreamPlayerManager.instance) !== null && _StreamPlayerManager$ !== void 0 ? _StreamPlayerManager$ : _StreamPlayerManager.instance = new _StreamPlayerManager();
});
function patchVideoApi() {
  var PREF_SKIP_SPLASH_VIDEO = getGlobalPref("ui.splashVideo.skip"),
    showFunc = function showFunc() {
      if (this.style.visibility = "visible", !this.videoWidth) return;
      var playerOptions = {
          processing: getStreamPref("video.processing"),
          processingMode: getStreamPref("video.processing.mode"),
          sharpness: getStreamPref("video.processing.sharpness"),
          saturation: getStreamPref("video.saturation"),
          contrast: getStreamPref("video.contrast"),
          brightness: getStreamPref("video.brightness")
        },
        streamPlayerManager = StreamPlayerManager.getInstance();
      streamPlayerManager.setVideoElement(this), streamPlayerManager.updateOptions(playerOptions, !1), streamPlayerManager.switchPlayerType(getStreamPref("video.player.type")), STATES.currentStream.streamPlayerManager = streamPlayerManager, BxEventBus.Stream.emit("state.playing", {
        $video: this
      });
    },
    nativePlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.nativePlay = nativePlay, HTMLMediaElement.prototype.play = function () {
    if (this.className && this.className.startsWith("XboxSplashVideo")) {
      if (PREF_SKIP_SPLASH_VIDEO) return this.volume = 0, this.style.display = "none", this.dispatchEvent(new Event("ended")), new Promise(() => {});
      return nativePlay.apply(this);
    }
    var $parent = this.parentElement;
    if (!this.src && ($parent === null || $parent === void 0 ? void 0 : $parent.dataset.testid) === "media-container") this.addEventListener("loadedmetadata", showFunc, {
      once: !0
    });
    return nativePlay.apply(this);
  };
}
function patchRtcCodecs() {
  if (getGlobalPref("stream.video.codecProfile") === "default") return;
  if (typeof RTCRtpTransceiver === "undefined" || !("setCodecPreferences" in RTCRtpTransceiver.prototype)) return !1;
}
function patchRtcPeerConnection() {
  var nativeCreateDataChannel = RTCPeerConnection.prototype.createDataChannel;
  RTCPeerConnection.prototype.createDataChannel = function () {
    var dataChannel = nativeCreateDataChannel.apply(this, arguments);
    return BxEventBus.Stream.emit("dataChannelCreated", {
      dataChannel
    }), dataChannel;
  };
  var maxVideoBitrateDef = getGlobalPrefDefinition("stream.video.maxBitrate"),
    maxVideoBitrate = getGlobalPref("stream.video.maxBitrate"),
    codec = getGlobalPref("stream.video.codecProfile");
  if (codec !== "default" || maxVideoBitrate < maxVideoBitrateDef.max) {
    var nativeSetLocalDescription = RTCPeerConnection.prototype.setLocalDescription;
    RTCPeerConnection.prototype.setLocalDescription = function (description) {
      if (codec !== "default") arguments[0].sdp = setCodecPreferences(arguments[0].sdp, codec);
      try {
        if (maxVideoBitrate < maxVideoBitrateDef.max && description) arguments[0].sdp = patchSdpBitrate(arguments[0].sdp, Math.round(maxVideoBitrate / 1000));
      } catch (e) {
        BxLogger.error("setLocalDescription", e);
      }
      return nativeSetLocalDescription.apply(this, arguments);
    };
  }
  var OrgRTCPeerConnection = window.RTCPeerConnection;
  window.RTCPeerConnection = function () {
    var conn = new OrgRTCPeerConnection();
    return STATES.currentStream.peerConnection = conn, conn.addEventListener("connectionstatechange", e => {
      BxLogger.info("connectionstatechange", conn.connectionState);
    }), conn;
  };
}
function patchAudioContext() {
  var OrgAudioContext = window.AudioContext,
    nativeCreateGain = OrgAudioContext.prototype.createGain;
  window.AudioContext = function (options) {
    if (options && options.latencyHint) options.latencyHint = 0;
    var ctx = new OrgAudioContext(options);
    return BxLogger.info("patchAudioContext", ctx, options), ctx.createGain = function () {
      var gainNode = nativeCreateGain.apply(this);
      return gainNode.gain.value = getStreamPref("audio.volume") / 100, STATES.currentStream.audioGainNode = gainNode, gainNode;
    }, STATES.currentStream.audioContext = ctx, ctx;
  };
}
function patchMeControl() {
  var overrideConfigs = {
      enableAADTelemetry: !1,
      enableTelemetry: !1,
      telEvs: "",
      oneDSUrl: ""
    },
    MSA = {
      MeControl: {
        API: {
          setDisplayMode: () => {},
          setMobileState: () => {},
          addEventListener: () => {},
          removeEventListener: () => {}
        }
      }
    },
    MeControl = {},
    MsaHandler = {
      get(target, prop, receiver) {
        return target[prop];
      },
      set(obj, prop, value) {
        if (prop === "MeControl" && value.Config) value.Config = Object.assign(value.Config, overrideConfigs);
        return obj[prop] = value, !0;
      }
    },
    MeControlHandler = {
      get(target, prop, receiver) {
        return target[prop];
      },
      set(obj, prop, value) {
        if (prop === "Config") value = Object.assign(value, overrideConfigs);
        return obj[prop] = value, !0;
      }
    };
  window.MSA = new Proxy(MSA, MsaHandler), window.MeControl = new Proxy(MeControl, MeControlHandler);
}
function disableAdobeAudienceManager() {
  Object.defineProperty(window, "adobe", {
    get() {
      return Object.freeze({});
    }
  });
}
function patchCanvasContext() {
  var nativeGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (contextType, contextAttributes) {
    if (contextType.includes("webgl")) {
      if (contextAttributes = contextAttributes || {}, !contextAttributes.isBx) {
        if (contextAttributes.antialias = !1, contextAttributes.powerPreference === "high-performance") contextAttributes.powerPreference = "low-power";
      }
    }
    return nativeGetContext.apply(this, [contextType, contextAttributes]);
  };
}
function patchPointerLockApi() {
  Object.defineProperty(document, "fullscreenElement", {
    configurable: !0,
    get() {
      return document.documentElement;
    }
  }), HTMLElement.prototype.requestFullscreen = function (options) {
    return Promise.resolve();
  };
  var pointerLockElement = null;
  Object.defineProperty(document, "pointerLockElement", {
    configurable: !0,
    get() {
      return pointerLockElement;
    }
  }), HTMLElement.prototype.requestPointerLock = function () {
    pointerLockElement = document.documentElement, window.dispatchEvent(new Event(BxEvent.POINTER_LOCK_REQUESTED));
  }, Document.prototype.exitPointerLock = function () {
    pointerLockElement = null, window.dispatchEvent(new Event(BxEvent.POINTER_LOCK_EXITED));
  };
}
class BaseGameBarAction {
  constructor() {}
  reset() {}
  onClick(e) {
    BxEventBus.Stream.emit("gameBar.activated", {});
  }
  render() {
    return this.$content;
  }
}
class ScreenshotAction extends BaseGameBarAction {
  constructor() {
    super();
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "onClick", e => {
      super.onClick(e), ScreenshotManager.getInstance().takeScreenshot();
    });
    this.$content = createButton({
      style: 8,
      icon: BxIcon.SCREENSHOT,
      title: t("take-screenshot"),
      onClick: this.onClick
    });
  }
}
class TouchControlAction extends BaseGameBarAction {
  constructor() {
    super();
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "onClick", e => {
      super.onClick(e);
      var isVisible = TouchController.toggleVisibility();
      this.$content.dataset.activated = (!isVisible).toString();
    });
    var $btnEnable = createButton({
        style: 8,
        icon: BxIcon.TOUCH_CONTROL_ENABLE,
        title: t("show-touch-controller"),
        onClick: this.onClick
      }),
      $btnDisable = createButton({
        style: 8,
        icon: BxIcon.TOUCH_CONTROL_DISABLE,
        title: t("hide-touch-controller"),
        onClick: this.onClick,
        classes: ["bx-activated"]
      });
    this.$content = CE("div", !1, $btnEnable, $btnDisable);
  }
  reset() {
    this.$content.dataset.activated = "false";
  }
}
class MicrophoneAction extends BaseGameBarAction {
  constructor() {
    super();
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "onClick", e => {
      super.onClick(e);
      var enabled = MicrophoneShortcut.toggle(!1);
      this.$content.dataset.activated = enabled.toString();
    });
    var $btnDefault = createButton({
        style: 8,
        icon: BxIcon.MICROPHONE,
        onClick: this.onClick,
        classes: ["bx-activated"]
      }),
      $btnMuted = createButton({
        style: 8,
        icon: BxIcon.MICROPHONE_MUTED,
        onClick: this.onClick
      });
    this.$content = CE("div", !1, $btnMuted, $btnDefault), BxEventBus.Stream.on("microphone.state.changed", payload => {
      var enabled = payload.state === "Enabled";
      this.$content.dataset.activated = enabled.toString(), this.$content.classList.remove("bx-gone");
    });
  }
  reset() {
    this.$content.classList.add("bx-gone"), this.$content.dataset.activated = "false";
  }
}
class TrueAchievementsAction extends BaseGameBarAction {
  constructor() {
    super();
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "onClick", e => {
      super.onClick(e), TrueAchievements.getInstance().open(!1);
    });
    this.$content = createButton({
      style: 8,
      icon: BxIcon.TRUE_ACHIEVEMENTS,
      onClick: this.onClick
    });
  }
}
class SpeakerAction extends BaseGameBarAction {
  constructor() {
    super();
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "onClick", e => {
      super.onClick(e), SoundShortcut.muteUnmute();
    });
    var $btnEnable = createButton({
        style: 8,
        icon: BxIcon.AUDIO,
        onClick: this.onClick
      }),
      $btnMuted = createButton({
        style: 8,
        icon: BxIcon.SPEAKER_MUTED,
        onClick: this.onClick,
        classes: ["bx-activated"]
      });
    this.$content = CE("div", !1, $btnEnable, $btnMuted), BxEventBus.Stream.on("speaker.state.changed", payload => {
      var enabled = payload.state === 0;
      this.$content.dataset.activated = (!enabled).toString();
    });
  }
  reset() {
    this.$content.dataset.activated = "false";
  }
}
class RendererAction extends BaseGameBarAction {
  constructor() {
    super();
    _defineProperty(this, "$content", void 0);
    _defineProperty(this, "onClick", e => {
      super.onClick(e), RendererShortcut.toggleVisibility();
    });
    var $btnDefault = createButton({
        style: 8,
        icon: BxIcon.EYE,
        onClick: this.onClick
      }),
      $btnActivated = createButton({
        style: 8,
        icon: BxIcon.EYE_SLASH,
        onClick: this.onClick,
        classes: ["bx-activated"]
      });
    this.$content = CE("div", !1, $btnDefault, $btnActivated), BxEventBus.Stream.on("video.visibility.changed", payload => {
      this.$content.dataset.activated = (!payload.isVisible).toString();
    });
  }
  reset() {
    this.$content.dataset.activated = "false";
  }
}
class GameBar {
  static getInstance() {
    if (typeof GameBar.instance === "undefined") if (getGlobalPref("gameBar.position") !== "off") GameBar.instance = new GameBar();else GameBar.instance = null;
    return GameBar.instance;
  }
  constructor() {
    _defineProperty(this, "LOG_TAG", "GameBar");
    _defineProperty(this, "$gameBar", void 0);
    _defineProperty(this, "$container", void 0);
    _defineProperty(this, "timeoutId", null);
    _defineProperty(this, "actions", []);
    _defineProperty(this, "beginHideTimeout", () => {
      this.clearHideTimeout(), this.timeoutId = window.setTimeout(() => {
        this.timeoutId = null, this.hideBar();
      }, GameBar.VISIBLE_DURATION);
    });
    _defineProperty(this, "clearHideTimeout", () => {
      this.timeoutId && clearTimeout(this.timeoutId), this.timeoutId = null;
    });
    _defineProperty(this, "hideBar", () => {
      this.clearHideTimeout(), this.$container.classList.replace("bx-show", "bx-hide");
    });
    BxLogger.info(this.LOG_TAG, "constructor()");
    var $container,
      position = getGlobalPref("gameBar.position"),
      $gameBar = CE("div", {
        id: "bx-game-bar",
        class: "bx-gone",
        "data-position": position
      }, $container = CE("div", {
        class: "bx-game-bar-container bx-offscreen"
      }), createSvgIcon(position === "bottom-left" ? BxIcon.CARET_RIGHT : BxIcon.CARET_LEFT));
    if (this.actions = [new ScreenshotAction(), ...(STATES.userAgent.capabilities.touch && getGlobalPref("touchController.mode") !== "off" ? [new TouchControlAction()] : []), new SpeakerAction(), new RendererAction(), new MicrophoneAction(), new TrueAchievementsAction()], position === "bottom-right") this.actions.reverse();
    var _iterator47 = _createForOfIteratorHelper(this.actions),
      _step47;
    try {
      for (_iterator47.s(); !(_step47 = _iterator47.n()).done;) {
        var action = _step47.value;
        $container.appendChild(action.render());
      }
    } catch (err) {
      _iterator47.e(err);
    } finally {
      _iterator47.f();
    }
    $gameBar.addEventListener("click", e => {
      if (e.target !== $gameBar) return;
      $container.classList.contains("bx-show") ? this.hideBar() : this.showBar();
    }), BxEventBus.Stream.on("gameBar.activated", this.hideBar), $container.addEventListener("pointerover", this.clearHideTimeout), $container.addEventListener("pointerout", this.beginHideTimeout), $container.addEventListener("transitionend", e => {
      $container.classList.replace("bx-hide", "bx-offscreen");
    }), document.documentElement.appendChild($gameBar), this.$gameBar = $gameBar, this.$container = $container, position !== "off" && window.addEventListener(BxEvent.XCLOUD_POLLING_MODE_CHANGED, (e => {
      if (STATES.isPlaying) window.BX_STREAM_SETTINGS.xCloudPollingMode !== "none" ? this.disable() : this.enable();
    }).bind(this));
  }
  enable() {
    this.$gameBar.classList.remove("bx-gone");
  }
  disable() {
    this.hideBar(), this.$gameBar.classList.add("bx-gone");
  }
  showBar() {
    this.$container.classList.remove("bx-offscreen", "bx-hide", "bx-gone"), this.$container.classList.add("bx-show"), this.beginHideTimeout();
  }
  reset() {
    var _iterator48 = _createForOfIteratorHelper(this.actions),
      _step48;
    try {
      for (_iterator48.s(); !(_step48 = _iterator48.n()).done;) {
        var action = _step48.value;
        action.reset();
      }
    } catch (err) {
      _iterator48.e(err);
    } finally {
      _iterator48.f();
    }
  }
}
_defineProperty(GameBar, "instance", void 0);
_defineProperty(GameBar, "VISIBLE_DURATION", 2000);
class XcloudApi {
  constructor() {
    _defineProperty(this, "LOG_TAG", "XcloudApi");
    _defineProperty(this, "CACHE_TITLES", {});
    _defineProperty(this, "CACHE_WAIT_TIME", {});
    BxLogger.info(this.LOG_TAG, "constructor()");
  }
  getTitleInfo(id) {
    var _this47 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee75() {
      var baseUri, json, _t38;
      return _regenerator().w(function (_context75) {
        while (1) switch (_context75.p = _context75.n) {
          case 0:
            if (!(id in _this47.CACHE_TITLES)) {
              _context75.n = 1;
              break;
            }
            return _context75.a(2, _this47.CACHE_TITLES[id]);
          case 1:
            baseUri = STATES.selectedRegion.baseUri;
            if (!(!baseUri || !STATES.gsToken)) {
              _context75.n = 2;
              break;
            }
            return _context75.a(2);
          case 2:
            _context75.p = 2;
            _context75.n = 3;
            return NATIVE_FETCH(`${baseUri}/v2/titles`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${STATES.gsToken}`,
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                alternateIds: [id],
                alternateIdType: "productId"
              })
            });
          case 3:
            _context75.n = 4;
            return _context75.v.json();
          case 4:
            json = _context75.v.results[0];
            _context75.n = 6;
            break;
          case 5:
            _context75.p = 5;
            _t38 = _context75.v;
            json = {};
          case 6:
            return _context75.a(2, (_this47.CACHE_TITLES[id] = json, json));
        }
      }, _callee75, null, [[2, 5]]);
    }))();
  }
  getWaitTime(id) {
    var _this48 = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee76() {
      var baseUri, json, _t39;
      return _regenerator().w(function (_context76) {
        while (1) switch (_context76.p = _context76.n) {
          case 0:
            if (!(id in _this48.CACHE_WAIT_TIME)) {
              _context76.n = 1;
              break;
            }
            return _context76.a(2, _this48.CACHE_WAIT_TIME[id]);
          case 1:
            baseUri = STATES.selectedRegion.baseUri;
            if (!(!baseUri || !STATES.gsToken)) {
              _context76.n = 2;
              break;
            }
            return _context76.a(2, null);
          case 2:
            _context76.p = 2;
            _context76.n = 3;
            return NATIVE_FETCH(`${baseUri}/v1/waittime/${id}`, {
              method: "GET",
              headers: {
                Authorization: `Bearer ${STATES.gsToken}`
              }
            });
          case 3:
            _context76.n = 4;
            return _context76.v.json();
          case 4:
            json = _context76.v;
            _context76.n = 6;
            break;
          case 5:
            _context76.p = 5;
            _t39 = _context76.v;
            json = {};
          case 6:
            return _context76.a(2, (_this48.CACHE_WAIT_TIME[id] = json, json));
        }
      }, _callee76, null, [[2, 5]]);
    }))();
  }
}
_XcloudApi = XcloudApi;
_defineProperty(XcloudApi, "instance", void 0);
_defineProperty(XcloudApi, "getInstance", () => {
  var _XcloudApi$instance;
  return (_XcloudApi$instance = _XcloudApi.instance) !== null && _XcloudApi$instance !== void 0 ? _XcloudApi$instance : _XcloudApi.instance = new _XcloudApi();
});
class GameTile {
  static showWaitTime($elm, productId) {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee77() {
      var totalWaitTime, api, info, waitTime, $div, duration;
      return _regenerator().w(function (_context77) {
        while (1) switch (_context77.n) {
          case 0:
            if (!$elm.hasWaitTime) {
              _context77.n = 1;
              break;
            }
            return _context77.a(2);
          case 1:
            $elm.hasWaitTime = !0;
            api = XcloudApi.getInstance();
            _context77.n = 2;
            return api.getTitleInfo(productId);
          case 2:
            info = _context77.v;
            if (!info) {
              _context77.n = 4;
              break;
            }
            _context77.n = 3;
            return api.getWaitTime(info.titleId);
          case 3:
            waitTime = _context77.v;
            if (waitTime) totalWaitTime = waitTime.estimatedAllocationTimeInSeconds;
          case 4:
            if (typeof totalWaitTime === "number" && isElementVisible($elm)) {
              $div = CE("div", {
                class: "bx-game-tile-wait-time"
              }, createSvgIcon(BxIcon.PLAYTIME), CE("span", !1, totalWaitTime < 60 ? totalWaitTime + "s" : secondsToHm(totalWaitTime))), duration = totalWaitTime >= 900 ? "long" : totalWaitTime >= 600 ? "medium" : totalWaitTime >= 300 ? "short" : "";
              if (duration) $div.dataset.duration = duration;
              $elm.insertAdjacentElement("afterbegin", $div);
            }
          case 5:
            return _context77.a(2);
        }
      }, _callee77);
    }))();
  }
  static requestWaitTime($elm, productId) {
    GameTile.timeoutId && clearTimeout(GameTile.timeoutId), GameTile.timeoutId = window.setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee78() {
      return _regenerator().w(function (_context78) {
        while (1) switch (_context78.n) {
          case 0:
            GameTile.showWaitTime($elm, productId);
          case 1:
            return _context78.a(2);
        }
      }, _callee78);
    })), 500);
  }
  static findProductId($elm) {
    var productId = null;
    try {
      if ($elm.tagName === "BUTTON" && $elm.className.includes("MruGameCard") || $elm.tagName === "A" && $elm.className.includes("GameCard")) {
        var props = getReactProps($elm.parentElement);
        if (Array.isArray(props.children)) productId = props.children[0].props.productId;else productId = props.children.props.productId;
      } else if ($elm.tagName === "A" && $elm.className.includes("GameItem")) {
        var _props = getReactProps($elm.parentElement);
        if (_props = _props.children.props, _props.location !== "NonStreamableGameItem") if ("productId" in _props) productId = _props.productId;else productId = _props.children.props.productId;
      }
    } catch (e) {}
    return productId;
  }
  static setup() {
    window.addEventListener(BxEvent.NAVIGATION_FOCUS_CHANGED, e => {
      var $elm = e.element;
      if (($elm.className || "").includes("MruGameCard")) {
        var $ol = $elm.closest("ol");
        if ($ol && !$ol.hasWaitTime) $ol.hasWaitTime = !0, $ol.querySelectorAll("button[class*=MruGameCard]").forEach($elm2 => {
          var productId = GameTile.findProductId($elm2);
          productId && GameTile.showWaitTime($elm2, productId);
        });
      } else {
        var productId = GameTile.findProductId($elm);
        productId && GameTile.requestWaitTime($elm, productId);
      }
    });
  }
}
_defineProperty(GameTile, "timeoutId", void 0);
class ProductDetailsPage {
  static injectButtons() {
    ProductDetailsPage.injectTimeoutId && clearTimeout(ProductDetailsPage.injectTimeoutId), ProductDetailsPage.injectTimeoutId = window.setTimeout(() => {
      var $inputsContainer = document.querySelector('div[class*="Header-module__gamePassAndInputsContainer"]');
      if ($inputsContainer && !$inputsContainer.dataset.bxInjected) {
        $inputsContainer.dataset.bxInjected = "true";
        var _parseDetailsPath = parseDetailsPath(window.location.pathname),
          productId = _parseDetailsPath.productId;
        if (LocalCoOpManager.getInstance().isSupported(productId || "")) $inputsContainer.insertAdjacentElement("afterend", CE("div", {
          class: "bx-product-details-icons bx-frosted"
        }, createSvgIcon(BxIcon.LOCAL_CO_OP), t("local-co-op")));
      }
      if (AppInterface) {
        var $container = document.querySelector("div[class*=ActionButtons-module__container]");
        if ($container && $container.parentElement) $container.parentElement.appendChild(CE("div", {
          class: "bx-product-details-buttons"
        }, ["android-handheld", "android"].includes(BX_FLAGS.DeviceInfo.deviceType) && ProductDetailsPage.$btnShortcut, ProductDetailsPage.$btnWallpaper));
      }
    }, 500);
  }
}
_defineProperty(ProductDetailsPage, "$btnShortcut", AppInterface && createButton({
  icon: BxIcon.CREATE_SHORTCUT,
  label: t("create-shortcut"),
  style: 64,
  onClick: e => {
    AppInterface.createShortcut(window.location.pathname.substring(6));
  }
}));
_defineProperty(ProductDetailsPage, "$btnWallpaper", AppInterface && createButton({
  icon: BxIcon.DOWNLOAD,
  label: t("wallpaper"),
  style: 64,
  onClick: e => {
    var details = parseDetailsPath(window.location.pathname);
    details && AppInterface.downloadWallpapers(details.titleSlug, details.productId);
  }
}));
_defineProperty(ProductDetailsPage, "injectTimeoutId", null);
class KeyboardShortcutHandler {
  constructor() {
    _defineProperty(this, "onKeyDown", e => {
      var _window$BX_STREAM_SET;
      if (window.BX_STREAM_SETTINGS.xCloudPollingMode !== "none") return;
      if (e.repeat) return;
      var fullKeyCode = KeyHelper.getFullKeyCodeFromEvent(e);
      if (!fullKeyCode) return;
      var action = (_window$BX_STREAM_SET = window.BX_STREAM_SETTINGS.keyboardShortcuts) === null || _window$BX_STREAM_SET === void 0 ? void 0 : _window$BX_STREAM_SET[fullKeyCode];
      if (action) e.preventDefault(), e.stopPropagation(), ShortcutHandler.runAction(action);
    });
  }
  start() {
    window.addEventListener("keydown", this.onKeyDown);
  }
  stop() {
    window.removeEventListener("keydown", this.onKeyDown);
  }
}
_KeyboardShortcutHandler = KeyboardShortcutHandler;
_defineProperty(KeyboardShortcutHandler, "instance", void 0);
_defineProperty(KeyboardShortcutHandler, "getInstance", () => {
  var _KeyboardShortcutHand;
  return (_KeyboardShortcutHand = _KeyboardShortcutHandler.instance) !== null && _KeyboardShortcutHand !== void 0 ? _KeyboardShortcutHand : _KeyboardShortcutHandler.instance = new _KeyboardShortcutHandler();
});
var VIBRATION_DATA_MAP = {
  gamepadIndex: 8,
  leftMotorPercent: 8,
  rightMotorPercent: 8,
  leftTriggerMotorPercent: 8,
  rightTriggerMotorPercent: 8,
  durationMs: 16
};
class DeviceVibrationManager {
  static getInstance() {
    if (typeof DeviceVibrationManager.instance === "undefined") if (STATES.browser.capabilities.deviceVibration) DeviceVibrationManager.instance = new DeviceVibrationManager();else DeviceVibrationManager.instance = null;
    return DeviceVibrationManager.instance;
  }
  constructor() {
    _defineProperty(this, "dataChannel", null);
    _defineProperty(this, "boundOnMessage", void 0);
    this.boundOnMessage = this.onMessage.bind(this), BxEventBus.Stream.on("dataChannelCreated", payload => {
      var dataChannel = payload.dataChannel;
      if ((dataChannel === null || dataChannel === void 0 ? void 0 : dataChannel.label) === "input") this.reset(), this.dataChannel = dataChannel, this.setupDataChannel();
    }), BxEventBus.Stream.on("deviceVibration.updated", () => this.setupDataChannel());
  }
  setupDataChannel() {
    if (!this.dataChannel) return;
    if (this.removeEventListeners(), window.BX_STREAM_SETTINGS.deviceVibrationIntensity > 0) this.dataChannel.addEventListener("message", this.boundOnMessage);
  }
  playVibration(data) {
    var vibrationIntensity = StreamSettings.settings.deviceVibrationIntensity;
    if (AppInterface) {
      AppInterface.vibrate(JSON.stringify(data), vibrationIntensity);
      return;
    }
    var realIntensity = Math.min(100, data.leftMotorPercent + data.rightMotorPercent / 2) * vibrationIntensity;
    if (realIntensity === 0 || realIntensity === 100) {
      window.navigator.vibrate(realIntensity ? data.durationMs : 0);
      return;
    }
    var pulseDuration = 200,
      onDuration = Math.floor(pulseDuration * realIntensity / 100),
      offDuration = pulseDuration - onDuration,
      repeats = Math.ceil(data.durationMs / pulseDuration),
      pulses = Array(repeats).fill([onDuration, offDuration]).flat();
    window.navigator.vibrate(pulses);
  }
  onMessage(e) {
    if (_typeof(e) !== "object" || !(e.data instanceof ArrayBuffer)) return;
    var dataView = new DataView(e.data),
      offset = 0,
      messageType;
    if (dataView.byteLength === 13) messageType = dataView.getUint16(offset, !0), offset += Uint16Array.BYTES_PER_ELEMENT;else messageType = dataView.getUint8(offset), offset += Uint8Array.BYTES_PER_ELEMENT;
    if (!(messageType & 128)) return;
    var vibrationType = dataView.getUint8(offset);
    if (offset += Uint8Array.BYTES_PER_ELEMENT, vibrationType !== 0) return;
    var data = {},
      key;
    for (key in VIBRATION_DATA_MAP) if (VIBRATION_DATA_MAP[key] === 16) data[key] = dataView.getUint16(offset, !0), offset += Uint16Array.BYTES_PER_ELEMENT;else data[key] = dataView.getUint8(offset), offset += Uint8Array.BYTES_PER_ELEMENT;
    this.playVibration(data);
  }
  removeEventListeners() {
    try {
      var _this$dataChannel;
      (_this$dataChannel = this.dataChannel) === null || _this$dataChannel === void 0 || _this$dataChannel.removeEventListener("message", this.boundOnMessage);
    } catch (e) {}
  }
  reset() {
    this.removeEventListeners(), this.dataChannel = null;
  }
}
_defineProperty(DeviceVibrationManager, "instance", void 0);
class StreamUiHandler {
  static cloneStreamHudButton($btnOrg, label, svgIcon) {
    if (!$btnOrg) return null;
    var $container = $btnOrg.cloneNode(!0),
      timeout;
    if (STATES.browser.capabilities.touch) {
      var onTransitionStart = e => {
          if (e.propertyName !== "opacity") return;
          timeout && clearTimeout(timeout), e.target.style.pointerEvents = "none";
        },
        onTransitionEnd = e => {
          if (e.propertyName !== "opacity") return;
          var $streamHud = e.target.closest("#StreamHud");
          if (!$streamHud) return;
          if ($streamHud.style.left === "0px") {
            var $target = e.target;
            timeout && clearTimeout(timeout), timeout = window.setTimeout(() => {
              $target.style.pointerEvents = "auto";
            }, 100);
          }
        };
      $container.addEventListener("transitionstart", onTransitionStart), $container.addEventListener("transitionend", onTransitionEnd);
    }
    var $button = $container.querySelector("button");
    if (!$button) return null;
    $button.setAttribute("title", label);
    var $orgSvg = $button.querySelector("svg");
    if (!$orgSvg) return null;
    var $svg = createSvgIcon(svgIcon);
    return $svg.style.fill = "none", $svg.setAttribute("class", $orgSvg.getAttribute("class") || ""), $svg.ariaHidden = "true", $orgSvg.replaceWith($svg), $container;
  }
  static cloneCloseButton($btnOrg, icon, className, onChange) {
    if (!$btnOrg) return null;
    var $btn = $btnOrg.cloneNode(!0),
      $svg = createSvgIcon(icon);
    return $svg.setAttribute("class", $btn.firstElementChild.getAttribute("class") || ""), $svg.style.fill = "none", $btn.classList.add(className), $btn.removeChild($btn.firstElementChild), $btn.appendChild($svg), $btn.addEventListener("click", onChange), $btn;
  }
  static handleStreamMenu() {
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee79() {
      var _document$querySelect8;
      var $btnCloseHud, $btnRefresh, $btnHome, _t40, _t41, _t42;
      return _regenerator().w(function (_context79) {
        while (1) switch (_context79.n) {
          case 0:
            $btnCloseHud = document.querySelector("button[class*=StreamMenu-module__backButton]");
            if ($btnCloseHud) {
              _context79.n = 1;
              break;
            }
            return _context79.a(2);
          case 1:
            $btnRefresh = StreamUiHandler.$btnRefresh, $btnHome = StreamUiHandler.$btnHome;
            if (typeof $btnRefresh === "undefined") $btnRefresh = StreamUiHandler.cloneCloseButton($btnCloseHud, BxIcon.REFRESH, "bx-stream-refresh-button", () => {
              confirm(t("confirm-reload-stream")) && window.location.reload();
            });
            if (typeof $btnHome === "undefined") $btnHome = StreamUiHandler.cloneCloseButton($btnCloseHud, BxIcon.HOME, "bx-stream-home-button", () => {
              confirm(t("back-to-home-confirm")) && (window.location.href = window.location.href.substring(0, 31));
            });
            if ($btnRefresh && $btnHome) $btnCloseHud.insertAdjacentElement("afterend", $btnRefresh), $btnRefresh.insertAdjacentElement("afterend", $btnHome);
            _t40 = (_document$querySelect8 = document.querySelector("div[class*=StreamMenu-module__menuContainer] > div[class*=Menu-module]")) === null || _document$querySelect8 === void 0;
            if (_t40) {
              _context79.n = 3;
              break;
            }
            _t41 = _document$querySelect8;
            _t42 = _t41.appendChild;
            _context79.n = 2;
            return StreamBadges.getInstance().render();
          case 2:
            _t42.call(_t41, _context79.v);
          case 3:
            return _context79.a(2);
        }
      }, _callee79);
    }))();
  }
  static handleSystemMenu($streamHud) {
    var $orgButton = $streamHud.querySelector("div[class^=HUDButton]");
    if (!$orgButton) return;
    if (StreamUiHandler.$btnStreamSettings && $streamHud.contains(StreamUiHandler.$btnStreamSettings)) return;
    var hideGripHandle = () => {
        var $gripHandle = document.querySelector("#StreamHud button[class^=GripHandle]");
        if ($gripHandle && $gripHandle.ariaExpanded === "true") $gripHandle.dispatchEvent(new PointerEvent("pointerdown")), $gripHandle.click(), $gripHandle.dispatchEvent(new PointerEvent("pointerdown")), $gripHandle.click();
      },
      $btnStreamSettings = StreamUiHandler.$btnStreamSettings;
    if (typeof $btnStreamSettings === "undefined") $btnStreamSettings = StreamUiHandler.cloneStreamHudButton($orgButton, t("better-xcloud"), BxIcon.BETTER_XCLOUD), $btnStreamSettings !== null && $btnStreamSettings !== void 0 && $btnStreamSettings.addEventListener("click", e => {
      hideGripHandle(), e.preventDefault(), SettingsDialog.getInstance().show();
    }), StreamUiHandler.$btnStreamSettings = $btnStreamSettings;
    var streamStats = StreamStats.getInstance(),
      $btnStreamStats = StreamUiHandler.$btnStreamStats;
    if (typeof $btnStreamStats === "undefined") $btnStreamStats = StreamUiHandler.cloneStreamHudButton($orgButton, t("stream-stats"), BxIcon.STREAM_STATS), $btnStreamStats !== null && $btnStreamStats !== void 0 && $btnStreamStats.addEventListener("click", /*#__PURE__*/function () {
      var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee80(e) {
        var btnStreamStatsOn;
        return _regenerator().w(function (_context80) {
          while (1) switch (_context80.n) {
            case 0:
              hideGripHandle();
              e.preventDefault();
              _context80.n = 1;
              return streamStats.toggle();
            case 1:
              btnStreamStatsOn = !streamStats.isHidden() && !streamStats.isGlancing();
              $btnStreamStats.classList.toggle("bx-stream-menu-button-on", btnStreamStatsOn);
            case 2:
              return _context80.a(2);
          }
        }, _callee80);
      }));
      return function (_x11) {
        return _ref11.apply(this, arguments);
      };
    }()), StreamUiHandler.$btnStreamStats = $btnStreamStats;
    var $btnParent = $orgButton.parentElement;
    if ($btnStreamSettings && $btnStreamStats) {
      var btnStreamStatsOn = !streamStats.isHidden() && !streamStats.isGlancing();
      $btnStreamStats.classList.toggle("bx-stream-menu-button-on", btnStreamStatsOn), $btnParent.insertBefore($btnStreamStats, $btnParent.lastElementChild), $btnParent.insertBefore($btnStreamSettings, $btnStreamStats);
    }
    var $dotsButton = $btnParent.lastElementChild;
    $dotsButton.parentElement.insertBefore($dotsButton, $dotsButton.parentElement.firstElementChild);
  }
  static reset() {
    StreamUiHandler.$btnStreamSettings = void 0, StreamUiHandler.$btnStreamStats = void 0, StreamUiHandler.$btnRefresh = void 0, StreamUiHandler.$btnHome = void 0;
  }
}
_defineProperty(StreamUiHandler, "$btnStreamSettings", void 0);
_defineProperty(StreamUiHandler, "$btnStreamStats", void 0);
_defineProperty(StreamUiHandler, "$btnRefresh", void 0);
_defineProperty(StreamUiHandler, "$btnHome", void 0);
function handleDeepLink() {
  var deepLinkData = JSON.parse(AppInterface.getDeepLinkData());
  if (console.log("deepLinkData", deepLinkData), !deepLinkData.host) return;
  var onReady = () => {
      if (deepLinkData.host === "PLAY") localRedirect("/launch/" + deepLinkData.data.join("/"));else if (deepLinkData.host === "DEVICE_CODE") localRedirect("/login/deviceCode");else if (deepLinkData.host === "REMOTE_PLAY") {
        var serverId = deepLinkData.data[0],
          resolution = deepLinkData.data[1] || "1080p",
          manager = RemotePlayManager.getInstance();
        if (!manager) return;
        if (manager.isReady()) {
          manager.play(serverId, resolution);
          return;
        }
        window.addEventListener(BxEvent.REMOTE_PLAY_READY, () => {
          manager.play(serverId, resolution);
        });
      }
    },
    handled = !1,
    observer = new MutationObserver(mutationList => {
      mutationList.forEach(mutation => {
        if (handled || mutation.type !== "childList") return;
        var $target = mutation.target;
        if (!handled && $target.className && $target.className.startsWith && $target.className.includes("HomePage-module__homePage")) {
          handled = !0, observer.disconnect(), setTimeout(onReady, 1000);
          return;
        }
      });
    });
  observer.observe(document.documentElement, {
    subtree: !0,
    childList: !0
  });
}
SettingsManager.getInstance();
if (window.location.pathname.includes("/auth/msa")) {
  var nativePushState = window.history.pushState;
  throw window.history.pushState = function () {
    for (var _len5 = arguments.length, args = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
      args[_key5] = arguments[_key5];
    }
    var url = args[2];
    if (url && (url.startsWith("/play") || url.substring(6).startsWith("/play"))) {
      console.log("Redirecting to xbox.com/play"), window.stop(), window.location.href = "https://www.xbox.com" + url;
      return;
    }
    return nativePushState.apply(this, arguments);
  }, new Error("[Better xCloud] Refreshing the page after logging in");
}
BxLogger.info("readyState", document.readyState);
if (BX_FLAGS.SafariWorkaround && document.readyState !== "loading") {
  window.stop();
  var css = "";
  css += '.bx-reload-overlay{position:fixed;top:0;bottom:0;left:0;right:0;display:flex;align-items:center;background:rgba(0,0,0,0.8);z-index:9999;color:#fff;text-align:center;font-weight:400;font-family:"Segoe UI",Arial,Helvetica,sans-serif;font-size:1.3rem}.bx-reload-overlay *:focus{outline:none !important}.bx-reload-overlay > div{margin:0 auto}.bx-reload-overlay a{text-decoration:none;display:inline-block;background:#107c10;color:#fff;border-radius:4px;padding:6px}';
  var isSafari = UserAgent.isSafari(),
    $secondaryAction;
  if (isSafari) $secondaryAction = CE("p", !1, t("settings-reloading"));else $secondaryAction = CE("a", {
    href: "https://better-xcloud.github.io/troubleshooting",
    target: "_blank"
  }, "ðŸ¤“ " + t("how-to-fix"));
  var $fragment = document.createDocumentFragment();
  throw $fragment.appendChild(CE("style", !1, css)), $fragment.appendChild(CE("div", {
    class: "bx-reload-overlay"
  }, CE("div", !1, CE("p", !1, t("load-failed-message")), $secondaryAction))), document.documentElement.appendChild($fragment), isSafari && window.location.reload(!0), new Error("[Better xCloud] Executing workaround for Safari");
}
if (!window.location.pathname.match(/^\/[a-zA-Z]{2}-[a-zA-Z]{2}\/play/)) throw new Error("[Better xCloud] Not xCloud page");
window.addEventListener("load", e => {
  window.setTimeout(() => {
    if (document.body.classList.contains("legacyBackground")) window.stop(), window.location.reload(!0);
  }, 3000);
});
document.addEventListener("readystatechange", e => {
  var _window$xbcUser, _RemotePlayManager$ge3;
  if (document.readyState !== "interactive") return;
  if (STATES.isSignedIn = !!((_window$xbcUser = window.xbcUser) !== null && _window$xbcUser !== void 0 && _window$xbcUser.isSignedIn), STATES.isSignedIn) (_RemotePlayManager$ge3 = RemotePlayManager.getInstance()) === null || _RemotePlayManager$ge3 === void 0 || _RemotePlayManager$ge3.initialize();
  if (getGlobalPref("ui.hideSections").includes("friends") || getGlobalPref("block.features").includes("friends")) {
    var _document$querySelect9;
    var $parent = (_document$querySelect9 = document.querySelector("div[class*=PlayWithFriendsSkeleton]")) === null || _document$querySelect9 === void 0 ? void 0 : _document$querySelect9.closest("div[class*=HomePage-module]");
    $parent && ($parent.style.display = "none");
  }
  preloadFonts();
});
if (AppInterface) window.addEventListener(BxEvent.XCLOUD_ROUTER_HISTORY_READY, e => {
  if (window.location.pathname.includes("/fireos-browser-update")) localRedirect("/play");else handleDeepLink();
}, {
  once: !0
});
window.BX_EXPOSED = BxExposed;
window.addEventListener(BxEvent.POPSTATE, onHistoryChanged);
window.addEventListener("popstate", onHistoryChanged);
window.history.pushState = patchHistoryMethod("pushState");
window.history.replaceState = patchHistoryMethod("replaceState");
BxEventBus.Script.on("ui.header.rendered", () => {
  HeaderSection.getInstance().checkHeader();
});
BxEventBus.Stream.on("state.loading", () => {
  if (window.location.pathname.includes("/launch/") && STATES.currentStream.titleInfo) STATES.currentStream.titleSlug = productTitleToSlug(STATES.currentStream.titleInfo.productInfo.title);else STATES.currentStream.titleSlug = "remote-play";
});
getGlobalPref("loadingScreen.gameArt.show") && BxEventBus.Script.on("titleInfo.ready", LoadingScreen.setup);
BxEventBus.Stream.on("state.starting", () => {
  LoadingScreen.hide();
  {
    var cursorHider = MouseCursorHider.getInstance();
    if (cursorHider) cursorHider.start(), cursorHider.hide();
  }
});
BxEventBus.Stream.on("state.playing", payload => {
  window.BX_STREAM_SETTINGS = StreamSettings.settings, StreamSettings.refreshAllSettings(), STATES.isPlaying = !0;
  {
    var gameBar = GameBar.getInstance();
    if (gameBar) gameBar.reset(), gameBar.enable(), gameBar.showBar();
    KeyboardShortcutHandler.getInstance().start();
    var $video = payload.$video;
    if (ScreenshotManager.getInstance().updateCanvasSize($video.videoWidth, $video.videoHeight), getStreamPref("localCoOp.enabled")) BxExposed.toggleLocalCoOp(!0), Toast.show(t("local-co-op"), t("enabled"));
  }
  updateVideoPlayer();
});
BxEventBus.Script.on("ui.error.rendered", () => {
  BxEventBus.Stream.emit("state.stopped", {});
});
BxEventBus.Script.on("ui.guideHome.rendered", () => {
  var $root = document.querySelector("#gamepass-dialog-root div[role=dialog] div[role=tabpanel] div[class*=HomeLandingPage]");
  $root && GuideMenu.getInstance().injectHome($root, STATES.isPlaying);
});
BxEventBus.Script.on("ui.guideAchievementProgress.rendered", () => {
  var $elm = document.querySelector("#gamepass-dialog-root button[class*=AchievementsButton-module__progressBarContainer]");
  if ($elm) TrueAchievements.getInstance().injectAchievementsProgress($elm);
});
BxEventBus.Script.on("ui.guideAchievementDetail.rendered", () => {
  var $elm = document.querySelector("#gamepass-dialog-root div[class^=AchievementDetailPage-module]");
  if ($elm) TrueAchievements.getInstance().injectAchievementDetailPage($elm);
});
BxEventBus.Stream.on("ui.streamMenu.rendered", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee81() {
  return _regenerator().w(function (_context81) {
    while (1) switch (_context81.n) {
      case 0:
        _context81.n = 1;
        return StreamUiHandler.handleStreamMenu();
      case 1:
        return _context81.a(2);
    }
  }, _callee81);
})));
BxEventBus.Stream.on("ui.streamHud.rendered", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee82() {
  var $elm;
  return _regenerator().w(function (_context82) {
    while (1) switch (_context82.n) {
      case 0:
        $elm = document.querySelector("#StreamHud");
        $elm && StreamUiHandler.handleSystemMenu($elm);
      case 1:
        return _context82.a(2);
    }
  }, _callee82);
})));
window.addEventListener(BxEvent.XCLOUD_RENDERING_COMPONENT, e => {
  if (e.component === "product-detail") ProductDetailsPage.injectButtons();
});
BxEventBus.Stream.on("dataChannelCreated", payload => {
  var dataChannel = payload.dataChannel;
  if ((dataChannel === null || dataChannel === void 0 ? void 0 : dataChannel.label) !== "message") return;
  dataChannel.addEventListener("message", /*#__PURE__*/function () {
    var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee83(msg) {
      var _currentStream$xboxTi;
      var currentStream, json, currentId, newId, productTitle;
      return _regenerator().w(function (_context83) {
        while (1) switch (_context83.n) {
          case 0:
            if (!(msg.origin === "better-xcloud" || typeof msg.data !== "string")) {
              _context83.n = 1;
              break;
            }
            return _context83.a(2);
          case 1:
            if (msg.data.includes("/titleinfo")) {
              _context83.n = 2;
              break;
            }
            return _context83.a(2);
          case 2:
            currentStream = STATES.currentStream, json = JSON.parse(JSON.parse(msg.data).content), currentId = (_currentStream$xboxTi = currentStream.xboxTitleId) !== null && _currentStream$xboxTi !== void 0 ? _currentStream$xboxTi : null, newId = parseInt(json.titleid, 16);
            if (!window.location.pathname.includes("/play/consoles/launch/")) {
              _context83.n = 5;
              break;
            }
            if (!(currentStream.titleSlug = "remote-play", json.focused)) {
              _context83.n = 4;
              break;
            }
            _context83.n = 3;
            return XboxApi.getProductTitle(newId);
          case 3:
            productTitle = _context83.v;
            if (productTitle) currentStream.titleSlug = productTitleToSlug(productTitle);else newId = -1;
            _context83.n = 5;
            break;
          case 4:
            newId = 0;
          case 5:
            if (currentId !== newId) currentStream.xboxTitleId = newId, BxEventBus.Stream.emit("xboxTitleId.changed", {
              id: newId
            });
          case 6:
            return _context83.a(2);
        }
      }, _callee83);
    }));
    return function (_x12) {
      return _ref14.apply(this, arguments);
    };
  }());
});
function unload() {
  var _EmulatedMkbHandler$g5, _NativeMkbHandler$get5, _DeviceVibrationManag, _STATES$currentStream9, _MouseCursorHider$get, _GameBar$getInstance;
  if (!STATES.isPlaying) return;
  BxLogger.warning("Unloading"), KeyboardShortcutHandler.getInstance().stop(), (_EmulatedMkbHandler$g5 = EmulatedMkbHandler.getInstance()) !== null && _EmulatedMkbHandler$g5 !== void 0 && _EmulatedMkbHandler$g5.destroy(), (_NativeMkbHandler$get5 = NativeMkbHandler.getInstance()) !== null && _NativeMkbHandler$get5 !== void 0 && _NativeMkbHandler$get5.destroy(), (_DeviceVibrationManag = DeviceVibrationManager.getInstance()) !== null && _DeviceVibrationManag !== void 0 && _DeviceVibrationManag.reset(), (_STATES$currentStream9 = STATES.currentStream.streamPlayerManager) !== null && _STATES$currentStream9 !== void 0 && _STATES$currentStream9.destroy(), STATES.isPlaying = !1, STATES.currentStream = {}, window.BX_EXPOSED.shouldShowSensorControls = !1, window.BX_EXPOSED.stopTakRendering = !1, NavigationDialogManager.getInstance().hide(), StreamStats.getInstance().destroy(), StreamBadges.getInstance().destroy(), (_MouseCursorHider$get = MouseCursorHider.getInstance()) !== null && _MouseCursorHider$get !== void 0 && _MouseCursorHider$get.stop(), TouchController.reset(), (_GameBar$getInstance = GameBar.getInstance()) !== null && _GameBar$getInstance !== void 0 && _GameBar$getInstance.disable(), BxEventBus.Stream.emit("xboxTitleId.changed", {
    id: -1
  });
}
BxEventBus.Stream.on("state.stopped", unload);
window.addEventListener("pagehide", e => {
  BxEventBus.Stream.emit("state.stopped", {});
});
window.addEventListener(BxEvent.CAPTURE_SCREENSHOT, e => {
  ScreenshotManager.getInstance().takeScreenshot();
});
function main() {
  if (GhPagesUtils.fetchLatestCommit(), getGlobalPref("nativeMkb.mode") !== "off") {
    var customList = getGlobalPref("nativeMkb.forcedGames");
    BX_FLAGS.ForceNativeMkbTitles.push(...customList);
  }
  if (StreamSettings.setup(), patchRtcPeerConnection(), patchRtcCodecs(), interceptHttpRequests(), patchVideoApi(), patchCanvasContext(), AppInterface && patchPointerLockApi(), getGlobalPref("audio.volume.booster.enabled") && patchAudioContext(), getGlobalPref("block.tracking")) patchMeControl(), disableAdobeAudienceManager();
  if (addCss(), StreamStatsCollector.setupEvents(), StreamBadges.setupEvents(), StreamStats.setupEvents(), WebGPUPlayer.prepare(), STATES.userAgent.capabilities.touch && TouchController.updateCustomList(), DeviceVibrationManager.getInstance(), BX_FLAGS.CheckForUpdate && checkForUpdate(), Patcher.init(), disablePwa(), getGlobalPref("touchController.mode") === "all") TouchController.setup();
  if (AppInterface && (getGlobalPref("mkb.enabled") || getGlobalPref("nativeMkb.mode") === "on")) STATES.pointerServerPort = AppInterface.startPointerServer() || 9269, BxLogger.info("startPointerServer", "Port", STATES.pointerServerPort.toString());
  if (getGlobalPref("ui.gameCard.waitTime.show") && GameTile.setup(), EmulatedMkbHandler.setupEvents(), getGlobalPref("ui.controllerStatus.show")) window.addEventListener("gamepadconnected", e => showGamepadToast(e.gamepad)), window.addEventListener("gamepaddisconnected", e => showGamepadToast(e.gamepad));
}
main();


