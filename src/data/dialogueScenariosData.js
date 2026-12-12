/**
 * dialogueScenariosData.js
 * Comprehensive dataset for Phase 4: Situational Dialogue Simulator & Culpables Drama
 * Authentic Iberian & Latin American Spanish pragmatic scenarios with branching trees,
 * tone evaluation (Tú vs Usted), cultural subtext, and colloquial romance idioms.
 */

export const DIALOGUE_SCENARIOS = [
  {
    id: 'tapas_madrid',
    title: 'Tapas en Madrid · El Mercado de San Miguel',
    titleEn: 'Tapas in Madrid · Street Culture & Bar Etiquette',
    category: 'Everyday Spain',
    categoryLabel: 'Vida Cotidiana · Madrid',
    level: 'A2-B1',
    register: 'tú / cortés',
    registerLabel: 'Tú informal con cortesía natural',
    location: 'Bar La Travesía, Barrio de La Latina, Madrid',
    coverImage: '🍷',
    summary: 'A lively, packed Madrid tapas bar on a Friday evening. The waiter is moving at 100 mph. You must order tapas, ask about ingredients, handle a mistake gracefully, and ask for the bill without committing tourist etiquette mistakes.',
    interlocutor: {
      name: 'Manolo',
      role: 'Camarero madrileño de toda la vida',
      roleEn: 'Fast-paced Madrid barkeep & server',
      avatarEmoji: '👨🏻‍🍳',
      accentColor: '#F59E0B',
      bio: 'Direct, warm, incredibly efficient. Dislikes stiff formality ("no me llames de usted que parezco un abuelo"), appreciates customers who know what they want and use natural Spanish bar phrasing.'
    },
    rootNodeId: 'node_start',
    nodes: {
      node_start: {
        id: 'node_start',
        speaker: 'Manolo',
        spanish: '¡Buenas tardes! Qué jaleo tenemos hoy... A ver, ¿qué os pongo de beber para ir abriendo boca?',
        english: 'Good evening! Quite a rush we have today... Let\'s see, what can I get you to drink to get started?',
        audioText: 'Buenas tardes. Qué jaleo tenemos hoy. A ver, qué os pongo de beber para ir abriendo boca.',
        mood: 'energético',
        choices: [
          {
            id: 'c1_natural',
            text: 'Buenas. Ponme una caña bien tirada y un vino tinto, por favor.',
            textEn: 'Hello. Give me a draught beer properly poured and a red wine, please.',
            toneRating: 'optimal',
            toneLabel: '100% Auténtico Madrileño',
            register: 'tú cortés',
            feedback: '¡Perfecto! In Spain, using the imperative "ponme" with "por favor" is standard, friendly bar etiquette. It conveys warmth without arrogance.',
            points: 25,
            nextNodeId: 'node_tapas_recom'
          },
          {
            id: 'c1_formal',
            text: 'Disculpe, señor, ¿sería tan amable de traernos dos cervezas cuando le sea posible?',
            textEn: 'Excuse me, sir, would you be so kind as to bring us two beers whenever it might be possible for you?',
            toneRating: 'excessive_formal',
            toneLabel: 'Demasiado Rígido / Libro de Texto',
            register: 'usted excesivo',
            feedback: 'Grammatically flawless, but in a noisy Madrid tapas tavern, this level of Victorian deference slows down the waiter and sounds slightly artificial or sarcastic.',
            points: 10,
            nextNodeId: 'node_manolo_formal_reaction'
          },
          {
            id: 'c1_abrupt',
            text: 'Yo quiero cerveza y vino ahora.',
            textEn: 'I want beer and wine now.',
            toneRating: 'abrupt',
            toneLabel: 'Seco y Maleducado',
            register: 'calco inglés "I want"',
            feedback: 'Direct translation of English "I want" sounds demanding and aggressive in Spanish without a polite buffer like "¿me pones...?" or "por favor".',
            points: 0,
            nextNodeId: 'node_manolo_abrupt_reaction'
          }
        ]
      },
      node_manolo_formal_reaction: {
        id: 'node_manolo_formal_reaction',
        speaker: 'Manolo',
        spanish: '¡Uy, por favor, no me hables de usted que me echas diez años encima! Aquí nos tuteamos todos. Oído: dos cañas fresquitas. ¿Y de picar qué queréis? Tenemos una tortilla recién cuajada de llorar.',
        english: 'Whoa, please don\'t use "usted" with me, you\'re adding ten years to my age! We use "tú" with everyone here. Noted: two cold beers. And to snack on? We have a freshly set tortilla that will make you weep.',
        audioText: 'Uy, por favor, no me hables de usted que me echas diez años encima. Aquí nos tuteamos todos. Oído, dos cañas fresquitas. Y de picar qué queréis?',
        mood: 'burlón y afable',
        choices: [
          {
            id: 'c_tortilla_yes',
            text: '¡Venga, esa tortilla tiene que caer! ¿Lleva cebolla?',
            textEn: 'Alright, we have to try that tortilla! Does it have onion?',
            toneRating: 'optimal',
            toneLabel: 'Coloquial Perfecto',
            register: 'tú natural',
            feedback: 'Excellent engagement with Spanish gastronomic culture ("la guerra de la cebolla") and natural enthusiasm.',
            points: 25,
            nextNodeId: 'node_tapas_served'
          },
          {
            id: 'c_tortilla_menu',
            text: 'Preferiría consultar la carta completa antes de tomar una decisión.',
            textEn: 'I would prefer to consult the full menu before making a decision.',
            toneRating: 'acceptable',
            toneLabel: 'Distante pero Correcto',
            register: 'formal neutro',
            feedback: 'Polite, though slightly distant. In tapas bars, trusting the waiter\'s daily specialty is part of the experience.',
            points: 15,
            nextNodeId: 'node_menu_consult'
          }
        ]
      },
      node_manolo_abrupt_reaction: {
        id: 'node_manolo_abrupt_reaction',
        speaker: 'Manolo',
        spanish: 'Tranquilo, majo, que aquí no te va a faltar de nada si pides con calma. Te marcho las cañas... ¿Vais a querer algo de comer o solo beber?',
        english: 'Take it easy, buddy, you won\'t lack anything here if you ask calmly. I\'ll get the beers rolling... Will you want something to eat or just drinks?',
        audioText: 'Tranquilo, majo, que aquí no te va a faltar de nada si pides con calma. Te marcho las cañas.',
        mood: 'ligeramente frío',
        choices: [
          {
            id: 'c_repair_apology',
            text: 'Disculpa, Manolo, ha sido un día largo. Ponnos una ración de bravas y perdona las prisas.',
            textEn: 'Sorry, Manolo, it has been a long day. Get us a plate of patatas bravas and forgive the rush.',
            toneRating: 'optimal',
            toneLabel: 'Reparación Conversacional Ejemplar',
            register: 'tú empático',
            feedback: 'Brilliant conversational repair. Using his name and acknowledging the rush immediately turns the dynamic back into friendly solidarity.',
            points: 30,
            nextNodeId: 'node_tapas_served'
          },
          {
            id: 'c_ignore_repair',
            text: 'Sí, patatas bravas.',
            textEn: 'Yes, patatas bravas.',
            toneRating: 'abrupt',
            toneLabel: 'Monosilábico',
            register: 'brusco',
            feedback: 'Monosyllabic responses make the interaction cold and robotic.',
            points: 5,
            nextNodeId: 'node_tapas_served'
          }
        ]
      },
      node_tapas_recom: {
        id: 'node_tapas_recom',
        speaker: 'Manolo',
        spanish: '¡Marchando esa caña y el rioja! Oye, os recomiendo pedir los pimientos de padrón y las croquetas de jamón ibérico caseras. ¿Qué os apetece?',
        english: 'Coming right up: beer and Rioja! Hey, I recommend getting the Padrón peppers and the homemade Iberian ham croquettes. What do you fancy?',
        audioText: 'Marchando esa caña y el rioja. Oye, os recomiendo pedir los pimientos de padrón y las croquetas de jamón ibérico caseras.',
        mood: 'entusiasmado',
        choices: [
          {
            id: 'c_combo_order',
            text: 'Pues ponnos media de croquetas y los pimientos, a ver si pican.',
            textEn: 'Then give us a half portion of croquettes and the peppers, let\'s see if they are spicy.',
            toneRating: 'optimal',
            toneLabel: 'Inmejorable Sabor Local',
            register: 'tú natural',
            feedback: 'References the famous Spanish proverb: "Los pimientos de Padrón, unos pican y otros non". Manolo will love this.',
            points: 25,
            nextNodeId: 'node_tapas_served'
          },
          {
            id: 'c_diet_inquiry',
            text: '¿Las croquetas llevan gluten o lácteos? Tengo intolerancia alimentaria.',
            textEn: 'Do the croquettes contain gluten or dairy? I have a food intolerance.',
            toneRating: 'optimal',
            toneLabel: 'Claro, Preciso y Necesario',
            register: 'directo educado',
            feedback: 'Clear, polite medical inquiry. Spanish waitstaff take allergens very seriously under EU food safety laws.',
            points: 25,
            nextNodeId: 'node_allergen_handled'
          }
        ]
      },
      node_allergen_handled: {
        id: 'node_allergen_handled',
        speaker: 'Manolo',
        spanish: '¡Menos mal que me lo dices! Las croquetas llevan harina de trigo y leche entera en la bechamel. Te marcho mejor unos pimientos asados y jamón al corte, ¿vale?',
        english: 'Good thing you told me! The croquettes have wheat flour and whole milk in the béchamel. I\'ll get you roasted peppers and hand-carved ham instead, alright?',
        audioText: 'Menos mal que me lo dices. Las croquetas llevan harina de trigo y leche entera en la bechamel.',
        mood: 'servicial y atento',
        choices: [
          {
            id: 'c_accept_alt',
            text: 'Muchísimas gracias, Manolo. Me parece perfecto.',
            textEn: 'Thank you very much, Manolo. Sounds perfect to me.',
            toneRating: 'optimal',
            toneLabel: 'Agradecido y Natural',
            register: 'tú cálido',
            feedback: 'Smooth agreement that keeps service flowing.',
            points: 25,
            nextNodeId: 'node_tapas_served'
          }
        ]
      },
      node_menu_consult: {
        id: 'node_menu_consult',
        speaker: 'Manolo',
        spanish: 'Faltaría más. Aquí tienes la carta en pizarra. Échale un vistazo tranquilo que vuelvo en un minuto con la bebida.',
        english: 'By all means. Here is the chalkboard menu. Take a relaxed look and I\'ll be back in a minute with the drinks.',
        audioText: 'Faltaría más. Aquí tienes la carta en pizarra. Échale un vistazo tranquilo.',
        mood: 'profesional',
        choices: [
          {
            id: 'c_order_after_menu',
            text: 'Ya lo tenemos claro: la ración de croquetas y un pincho de tortilla.',
            textEn: 'We have got it clear now: the portion of croquettes and a slice of tortilla.',
            toneRating: 'optimal',
            toneLabel: 'Rápido y Decidido',
            register: 'tú estándar',
            feedback: 'Clear and concise, ideal for keeping a busy bar moving.',
            points: 20,
            nextNodeId: 'node_tapas_served'
          }
        ]
      },
      node_tapas_served: {
        id: 'node_tapas_served',
        speaker: 'Manolo',
        spanish: '¡Aquí tenéis: calentito y recién salido de cocina! Que aproveche. Cualquier cosa que necesitéis, me dais un silbido.',
        english: 'Here you go: piping hot and straight out of the kitchen! Enjoy your meal. Anything else you need, just give me a wave.',
        audioText: 'Aquí tenéis: calentito y recién salido de cocina. Que aproveche.',
        mood: 'satisfecho',
        choices: [
          {
            id: 'c_ask_bill_optimal',
            text: '¡Estaba todo riquísimo! Oye, Manolo, ¿nos cobras cuando puedas, por favor?',
            textEn: 'Everything was delicious! Hey, Manolo, could you charge us whenever you have a chance, please?',
            toneRating: 'optimal',
            toneLabel: 'La Fórmula de Oro Española',
            register: 'tú empático',
            feedback: 'The golden phrase in Spain: "¿Nos cobras cuando puedas?" is 100x more natural than asking for "la cuenta" like a military command.',
            points: 30,
            nextNodeId: 'node_end_success'
          },
          {
            id: 'c_ask_bill_literal',
            text: '¡Camarero! ¡Tráigame la cuenta inmediatamente!',
            textEn: 'Waiter! Bring me the bill immediately!',
            toneRating: 'abrupt',
            toneLabel: 'Maleducado y Ofensivo',
            register: 'imperativo imperioso',
            feedback: 'Yelling "¡Camarero!" and demanding the bill immediately will cause the entire bar to look at you in disbelief.',
            points: 0,
            nextNodeId: 'node_end_rude'
          }
        ]
      },
      node_end_success: {
        id: 'node_end_success',
        speaker: 'Manolo',
        spanish: '¡Faltaría más, pareja! Son veintidós con cincuenta en total. ¿Vais a pagar con tarjeta o en efectivo? Ha sido un gustazo teneros por aquí.',
        english: 'Right away! That\'s twenty-two fifty in total. Will you be paying with card or cash? It was a real pleasure having you here.',
        audioText: 'Faltaría más, pareja. Son veintidós con cincuenta en total. ¿Vais a pagar con tarjeta o en efectivo?',
        mood: 'alegre y agradecido',
        isTerminal: true,
        terminalOutcome: {
          success: true,
          badge: '🏆 Maestro del Tapeo Madrileño',
          summary: 'You successfully navigated rapid Spanish bar culture, spoke with authentic casual politeness, avoided stiff textbook traps, and closed the bill with native flair.'
        }
      },
      node_end_rude: {
        id: 'node_end_rude',
        speaker: 'Manolo',
        spanish: 'Aquí no hace falta gritar, oiga. La cuenta son veintidós con cincuenta. Tenga el datáfono.',
        english: 'No need to yell here, hear me? The bill is twenty-two fifty. Here is the card reader.',
        audioText: 'Aquí no hace falta gritar, oiga. La cuenta son veintidós con cincuenta.',
        mood: 'ofendido',
        isTerminal: true,
        terminalOutcome: {
          success: false,
          badge: '⚠️ Tensión Cultural Innecesaria',
          summary: 'Your syntax was grammatically correct, but the tone violated Spanish hospitality etiquette. Remember that in Spain, dining is social, and waitstaff are treated as equals.'
        }
      }
    }
  },

  {
    id: 'mansion_leister',
    title: 'Enfrentamiento en la Mansión Leister · Noah & Nick',
    titleEn: 'Showdown at the Leister Mansion · Noah & Nick',
    category: 'Culpables Drama',
    categoryLabel: 'Novela YA · Culpa mía',
    level: 'B1-B2',
    register: 'tú / sarcástico',
    registerLabel: 'Tú desafiante · Lenguaje juvenil de novela',
    location: 'Pasillo de la segunda planta, Mansión Leister, Los Ángeles',
    coverImage: '🔥',
    summary: 'Past 1:00 AM in the silent corridors of the Leister estate. You (Noah) run into Nick coming back from the underground races, leather jacket smelling of rain and smoke. He blocks your way with an arrogant smirk.',
    interlocutor: {
      name: 'Nick Leister',
      role: 'Hijo arrogante del multimillonario William Leister',
      roleEn: 'High-status bad boy protagonist',
      avatarEmoji: '⚡',
      accentColor: '#EF4444',
      bio: 'Sarcastic, fiercely perceptive, used to everyone bowing to his demands. He tests boundaries relentlessly. If you act like a meek victim, he dismisses you; if you fire back with sharp wit and clear boundaries, he is intrigued.'
    },
    rootNodeId: 'node_hallway_meet',
    nodes: {
      node_hallway_meet: {
        id: 'node_hallway_meet',
        speaker: 'Nick',
        spanish: 'Vaya, vaya... ¿La nueva hermanita no puede dormir en su jaula de oro? ¿O es que estabas esperando despierta para ver a qué hora llegaba?',
        english: 'Well, well... Can the new little stepsister not sleep in her golden cage? Or were you staying awake waiting to see what time I got in?',
        audioText: 'Vaya, vaya. La nueva hermanita no puede dormir en su jaula de oro? O es que estabas esperando despierta?',
        mood: 'provocador',
        choices: [
          {
            id: 'c_sharp_retort',
            text: 'Ni en tus mejores sueños, Nicholas. Iba a la cocina por un vaso de agua, pero ya veo que el pasillo está lleno de basura.',
            textEn: 'Not in your wildest dreams, Nicholas. I was going to the kitchen for a glass of water, but I see the hallway is full of trash.',
            toneRating: 'optimal',
            toneLabel: 'Réplica Afilada (Estilo Noah)',
            register: 'tú sarcástico',
            feedback: 'Exact tone of Mercedes Ron\'s heroine Noah: refusing to shrink, weaponizing his full name "Nicholas" to mock his swagger, and matching his sarcasm.',
            points: 30,
            nextNodeId: 'node_nick_surprised'
          },
          {
            id: 'c_meek_defense',
            text: 'Lo siento, no quería molestar. Solo tengo sed. Por favor, déjame pasar a mi habitación.',
            textEn: 'I am sorry, I did not want to disturb. I am just thirsty. Please, let me pass to my room.',
            toneRating: 'submissive',
            toneLabel: 'Sumisa y Asustada',
            register: 'tú tímido',
            feedback: 'In YA romance dynamics, showing immediate submission invites him to keep teasing and asserting dominance.',
            points: 10,
            nextNodeId: 'node_nick_condescending'
          },
          {
            id: 'c_formal_distance',
            text: 'Disculpe, señor Leister. Creo que este comportamiento no es apropiado entre personas que conviven bajo el mismo techo.',
            textEn: 'Excuse me, Mr. Leister. I believe this behavior is inappropriate between people living under the same roof.',
            toneRating: 'inappropriate_register',
            toneLabel: 'Inverosímil en Ficción Juvenil',
            register: 'usted doctoral',
            feedback: 'Nobody speaks to their teenage stepbrother in formal usted unless pretending to be a Victorian lawyer. Nick will burst out laughing.',
            points: 5,
            nextNodeId: 'node_nick_mock_formal'
          }
        ]
      },
      node_nick_surprised: {
        id: 'node_nick_surprised',
        speaker: 'Nick',
        spanish: 'Ouch. Tienes lengua afilada para ser tan canija, ¿eh? Me gusta. Pero ten cuidado, Noah... En esta casa, quien juega con fuego suele terminar quemándose.',
        english: 'Ouch. You have quite a sharp tongue for someone so pint-sized, huh? I like it. But be careful, Noah... In this house, whoever plays with fire usually ends up burned.',
        audioText: 'Ouch. Tienes lengua afilada para ser tan canija, eh? Me gusta. Pero ten cuidado, Noah. Quien juega con fuego se quema.',
        mood: 'intrigado y desafiante',
        choices: [
          {
            id: 'c_boundary_fire',
            text: 'El fuego solo quema a quien le tiene miedo, Nick. Apártate de la puerta y ahórrame tus discursitos de chico malo.',
            textEn: 'Fire only burns those who are afraid of it, Nick. Step away from the door and spare me your bad boy speeches.',
            toneRating: 'optimal',
            toneLabel: 'Golpe Maestro Dramático',
            register: 'tú contundente',
            feedback: 'High-voltage novel tension! Uses the reflexive imperative "apártate" and the dismissive diminutive "discursitos". Unflinching psychological ground.',
            points: 35,
            nextNodeId: 'node_nick_respect'
          },
          {
            id: 'c_flustered_stumble',
            text: 'Y-yo no le tengo miedo a nada... y menos a alguien como tú...',
            textEn: 'I-I am not afraid of anything... least of all someone like you...',
            toneRating: 'acceptable',
            toneLabel: 'Vulnerable pero Humano',
            register: 'tú vacilante',
            feedback: 'Believable vulnerability, though the stutter gives him the upper hand.',
            points: 15,
            nextNodeId: 'node_nick_presses'
          }
        ]
      },
      node_nick_condescending: {
        id: 'node_nick_condescending',
        speaker: 'Nick',
        spanish: 'Relájate, novata. No muerdo... a menos que me lo pidan. Puedes pasar, pero grábate esto: tú y tu madre sois las forasteras aquí.',
        english: 'Relax, rookie. I don\'t bite... unless I\'m asked to. You can pass, but engrave this in your head: you and your mother are the outsiders here.',
        audioText: 'Relájate, novata. No muerdo a menos que me lo pidan. Puedes pasar.',
        mood: 'altivo',
        choices: [
          {
            id: 'c_defend_mom',
            text: 'Con mi madre no te metas, Nicholas. No tienes ni la mitad de clase que ella.',
            textEn: 'Don\'t mess with my mother, Nicholas. You don\'t have half the class she does.',
            toneRating: 'optimal',
            toneLabel: 'Orgullo Recuperado',
            register: 'tú imperativo negativo',
            feedback: 'Essential grammar: negative imperative with pronoun "no te metas" (don\'t meddle). Re-establishes dignity.',
            points: 25,
            nextNodeId: 'node_nick_respect'
          }
        ]
      },
      node_nick_mock_formal: {
        id: 'node_nick_mock_formal',
        speaker: 'Nick',
        spanish: '¿"Señor Leister"? ¿En serio? Jajaja... Madre mía, ¿de qué internado de monjas te ha sacado mi padre?',
        english: '"Mr. Leister"? Seriously? Hahaha... My God, what nun boarding school did my father pull you out of?',
        audioText: 'Señor Leister? En serio? De qué internado de monjas te ha sacado mi padre?',
        mood: 'carcajada burlona',
        choices: [
          {
            id: 'c_snap_out',
            text: 'De ninguno. Simplemente intentaba comprobar si sabías lo que significa la educación básica, pero veo que no.',
            textEn: 'None. I was simply trying to test if you knew what basic manners meant, but I see you don\'t.',
            toneRating: 'optimal',
            toneLabel: 'Giro Inteligente',
            register: 'tú sarcástico',
            feedback: 'Clever pivot that reframes the formal attempt as an intentional trap to expose his lack of manners.',
            points: 25,
            nextNodeId: 'node_nick_respect'
          }
        ]
      },
      node_nick_presses: {
        id: 'node_nick_presses',
        speaker: 'Nick',
        spanish: '¿Seguro que no me tienes miedo? Porque tus pupilas están dilatadas y estás conteniendo el aliento desde que me acerqué.',
        english: 'Are you sure you\'re not afraid of me? Because your pupils are dilated and you\'ve been holding your breath since I stepped close.',
        audioText: 'Seguro que no me tienes miedo? Porque tus pupilas están dilatadas.',
        mood: 'magnético e intimidante',
        choices: [
          {
            id: 'c_close_space',
            text: 'No es miedo, Nick. Es asco. Y ahora, con permiso.',
            textEn: 'It is not fear, Nick. It is disgust. And now, excuse me.',
            toneRating: 'optimal',
            toneLabel: 'Frío y Demoledor',
            register: 'tú cortante',
            feedback: 'Brutal YA romantic comeback. Leaves him stunned in his tracks.',
            points: 30,
            nextNodeId: 'node_end_novel_truce'
          }
        ]
      },
      node_nick_respect: {
        id: 'node_nick_respect',
        speaker: 'Nick',
        spanish: 'Vale, punto para ti, Noah. Da gusto ver que alguien en esta casa tiene agallas. Pasa... la cocina está a la izquierda. Y no hagas ruido, que mi viejo duerme ligero.',
        english: 'Alright, point to you, Noah. It\'s refreshing to see someone in this house has guts. Go ahead... the kitchen is on the left. And don\'t make noise, my old man sleeps light.',
        audioText: 'Vale, punto para ti, Noah. Da gusto ver que alguien en esta casa tiene agallas. Pasa.',
        mood: 'respeto contenido',
        isTerminal: true,
        terminalOutcome: {
          success: true,
          badge: '👑 Respeto de Nicholas Leister Desbloqueado',
          summary: 'You matched the signature tension of Culpa mía: quick reflexes, cutting youth idioms, defensive emotional barriers, and unwavering confidence against Nick\'s games.'
        }
      },
      node_end_novel_truce: {
        id: 'node_end_novel_truce',
        speaker: 'Nick',
        spanish: 'Vaya carácter... Esto se va a poner muy interesante, hermanita.',
        english: 'What a temper... This is going to get very interesting, little stepsister.',
        audioText: 'Vaya carácter. Esto se va a poner muy interesante, hermanita.',
        mood: 'sonrisa enigmática',
        isTerminal: true,
        terminalOutcome: {
          success: true,
          badge: '⚡ Tregua Tensa en la Madrugada',
          summary: 'You walked away with your head held high, setting a boundary that established you as a force to be reckoned with.'
        }
      }
    }
  },

  {
    id: 'hotel_alfonso_sevilla',
    title: 'Registro en el Hotel Alfonso XIII · Sevilla',
    titleEn: 'Check-in at Hotel Alfonso XIII · High-Register Seville Luxury',
    category: 'Formal Luxury',
    categoryLabel: 'Protocolo & Cortesía · Andalucía',
    level: 'B1',
    register: 'usted / máxima cortesía',
    registerLabel: 'Usted reverencial y fórmulas condicionales',
    location: 'Recepción de mármol, Hotel Alfonso XIII, Sevilla',
    coverImage: '🏨',
    summary: 'You arrive at one of Spain\'s most historic 5-star palatial hotels after an international flight. The head concierge speaks with impeccable aristocratic courtesy. You must check in, request luggage assistance, and address a room specification preference using formal Spanish.',
    interlocutor: {
      name: 'Doña Carmen',
      role: 'Jefa de Recepción y Concierge',
      roleEn: 'Head Receptionist & Protocol Specialist',
      avatarEmoji: '🛎️',
      accentColor: '#10B981',
      bio: 'Elegantly spoken, attentive to the slightest nuance of etiquette. Expects "Usted", conditional requests ("¿Sería tan amable...?"), and proper Spanish formality.'
    },
    rootNodeId: 'node_hotel_arrival',
    nodes: {
      node_hotel_arrival: {
        id: 'node_hotel_arrival',
        speaker: 'Doña Carmen',
        spanish: 'Muy buenas tardes y sean bienvenidos al Hotel Alfonso XIII. Es un verdadero honor recibirles en Sevilla. ¿Tienen reserva con nosotros?',
        english: 'A very good afternoon and welcome to Hotel Alfonso XIII. It is a true honor to receive you in Seville. Do you have a reservation with us?',
        audioText: 'Muy buenas tardes y sean bienvenidos al Hotel Alfonso XIII. Es un verdadero honor recibirles en Sevilla.',
        mood: 'exquisita cortesía',
        choices: [
          {
            id: 'c_hotel_formal_yes',
            text: 'Buenas tardes. Sí, tenemos una reserva a nombre de Taylor. Aquí tiene mi pasaporte y la confirmación.',
            textEn: 'Good afternoon. Yes, we have a reservation under the name Taylor. Here is my passport and the confirmation.',
            toneRating: 'optimal',
            toneLabel: 'Fórmula de Protocolo Impecable',
            register: 'usted formal',
            feedback: 'Perfect register: "a nombre de..." and "aquí tiene..." (polite 3rd person singular). Shows high communicative competence.',
            points: 25,
            nextNodeId: 'node_hotel_room_found'
          },
          {
            id: 'c_hotel_casual',
            text: 'Hola, Carmen, ¿qué tal? Sí, tengo una habitación reservada.',
            textEn: 'Hey, Carmen, what\'s up? Yeah, I have a room reserved.',
            toneRating: 'inappropriate_register',
            toneLabel: 'Demasiado Informal para un Hotel 5 Estrellas',
            register: 'tú descolocado',
            feedback: 'Addressing the head receptionist by first name and saying "¿qué tal?" in a historic palace breaks formal hospitality etiquette in southern Spain.',
            points: 5,
            nextNodeId: 'node_hotel_carmen_corrects'
          }
        ]
      },
      node_hotel_carmen_corrects: {
        id: 'node_hotel_carmen_corrects',
        speaker: 'Doña Carmen',
        spanish: 'Buenas tardes. Si me permite su documentación, procederé a comprobar los datos de su estancia de inmediato.',
        english: 'Good afternoon. If you allow me your identification, I will proceed to verify the details of your stay immediately.',
        audioText: 'Buenas tardes. Si me permite su documentación, procederé a comprobar los datos.',
        mood: 'profesional distante',
        choices: [
          {
            id: 'c_hotel_pivot_formal',
            text: 'Por supuesto, disculpe. Aquí tiene. Le agradeceríamos si pudiese confirmarnos si la habitación tiene vistas al patio sevillano.',
            textEn: 'Of course, excuse me. Here you have it. We would appreciate it if you could confirm if the room has views of the Sevillian courtyard.',
            toneRating: 'optimal',
            toneLabel: 'Corrección Exquisita con Condicional',
            register: 'usted elegante',
            feedback: 'Masterful use of polite conditional: "Le agradeceríamos si pudiese confirmarnos..." Smooth recovery of prestige register.',
            points: 30,
            nextNodeId: 'node_hotel_room_found'
          }
        ]
      },
      node_hotel_room_found: {
        id: 'node_hotel_room_found',
        speaker: 'Doña Carmen',
        spanish: 'Efectivamente, aquí figura su Suite Deluxe. Hemos tenido la deferencia de asignarles una estancia en la planta noble con vistas al patio de los naranjos. ¿Precisarán ayuda con su equipaje hasta la habitación?',
        english: 'Indeed, your Deluxe Suite appears here. We have taken the courtesy of assigning you a room on the noble floor overlooking the orange tree courtyard. Will you require assistance with your luggage to the room?',
        audioText: 'Efectivamente, aquí figura su Suite Deluxe. Hemos tenido la deferencia de asignarles una estancia en la planta noble.',
        mood: 'sonrisa cálida y distinguida',
        choices: [
          {
            id: 'c_hotel_luggage_optimal',
            text: 'Sería un placer, muchísimas gracias. ¿Tendría la amabilidad de indicarnos a qué hora se sirve el desayuno?',
            textEn: 'It would be a pleasure, thank you very much. Would you have the kindness to indicate to us at what time breakfast is served?',
            toneRating: 'optimal',
            toneLabel: 'Cortesía de Alto Rango',
            register: 'usted exquisito',
            feedback: '"¿Tendría la amabilidad de...?" is the pinnacle of respectful Spanish inquiry.',
            points: 30,
            nextNodeId: 'node_hotel_end_success'
          },
          {
            id: 'c_hotel_luggage_direct',
            text: 'Sí, que suban las maletas. ¿A qué hora es el desayuno?',
            textEn: 'Yes, have them bring up the bags. What time is breakfast?',
            toneRating: 'abrupt',
            toneLabel: 'Demasiado Seco',
            register: 'imperativo cortante',
            feedback: 'Functional, but sounds commanding rather than appreciative of hospitality staff.',
            points: 10,
            nextNodeId: 'node_hotel_end_success'
          }
        ]
      },
      node_hotel_end_success: {
        id: 'node_hotel_end_success',
        speaker: 'Doña Carmen',
        spanish: 'El desayuno buffet se sirve en la galería acristalada de siete a diez y media. Nuestro botones les acompañará de inmediato. Que tengan una estancia inolvidable en Sevilla.',
        english: 'The buffet breakfast is served in the glass gallery from seven to ten-thirty. Our bellhop will accompany you immediately. Have an unforgettable stay in Seville.',
        audioText: 'El desayuno buffet se sirve en la galería acristalada de siete a diez y media. Que tengan una estancia inolvidable.',
        mood: 'homenaje protocolario',
        isTerminal: true,
        terminalOutcome: {
          success: true,
          badge: '👑 Diplomacia de la Hospitalidad Sevillana',
          summary: 'You demonstrated complete control of high-register "Usted", polite conditionals, and respectful diplomatic conventions in prestigious Iberian hospitality.'
        }
      }
    }
  },

  {
    id: 'clinica_urgencias',
    title: 'Consulta Médica de Urgencias · Valencia',
    titleEn: 'Medical Emergency Clinic · Symptoms, Precision & Health Dialogue',
    category: 'Emergency Health',
    categoryLabel: 'Salud & Urgencias · Valencia',
    level: 'B1-B2',
    register: 'usted / médico profesional',
    registerLabel: 'Precisión anatómica y descripción sintomática',
    location: 'Box 4, Servicio de Urgencias, Hospital Clínico de Valencia',
    coverImage: '🏥',
    summary: 'You are abroad and develop sudden severe abdominal pain and fever. You must clearly distinguish acute stabbing pain (pinchazo) from dull aches, explain onset duration, state medication allergies, and understand the doctor\'s medical guidance.',
    interlocutor: {
      name: 'Dra. Navarro',
      role: 'Médico adjunto de Urgencias',
      roleEn: 'Attending Emergency Physician',
      avatarEmoji: '🩺',
      accentColor: '#3B82F6',
      bio: 'Pragmatic, caring, focused on diagnostic precision. Needs clear descriptions of timeline ("desde hace cuánto"), pain quality ("agudo, punzante o sordo"), and allergies.'
    },
    rootNodeId: 'node_med_triage',
    nodes: {
      node_med_triage: {
        id: 'node_med_triage',
        speaker: 'Dra. Navarro',
        spanish: 'Buenas tardes. Siéntese aquí, por favor. Cuénteme, ¿qué le ocurre y desde cuándo siente este malestar?',
        english: 'Good afternoon. Please sit here. Tell me, what is bothering you and how long have you felt this discomfort?',
        audioText: 'Buenas tardes. Siéntese aquí, por favor. Cuénteme, qué le ocurre y desde cuándo siente este malestar?',
        mood: 'clínico y concentrado',
        choices: [
          {
            id: 'c_med_precise',
            text: 'Doctora, desde anoche tengo un dolor punzante muy agudo en el costado derecho, acompañado de náuseas y febrícula.',
            textEn: 'Doctor, since last night I have a very sharp stabbing pain on my right side, accompanied by nausea and low-grade fever.',
            toneRating: 'optimal',
            toneLabel: 'Descripción Clínica Ejemplar',
            register: 'médico preciso',
            feedback: 'Brilliant diagnostic vocabulary: "dolor punzante" (stabbing pain), "costado derecho" (right side), "febrícula" (low fever). Saves vital triage minutes.',
            points: 30,
            nextNodeId: 'node_med_palpation'
          },
          {
            id: 'c_med_vague',
            text: 'Me duele mucho el estómago. Me siento fatal desde hace tiempo.',
            textEn: 'My stomach hurts a lot. I have felt terrible for a while.',
            toneRating: 'acceptable',
            toneLabel: 'Demasiado Vago',
            register: 'coloquial impreciso',
            feedback: 'Understandable, but "el estómago" is non-specific (could be indigestion, appendicitis, kidney stone). Doctors need exact location and pain character.',
            points: 15,
            nextNodeId: 'node_med_clarify'
          }
        ]
      },
      node_med_clarify: {
        id: 'node_med_clarify',
        speaker: 'Dra. Navarro',
        spanish: 'Necesito que sea más específico, por favor. ¿El dolor es continuo o va por retortijones? ¿Le molesta más al respirar hondo o al presionar?',
        english: 'I need you to be more specific, please. Is the pain constant or does it come in cramping spasms? Does it hurt more when breathing deeply or when pressing?',
        audioText: 'Necesito que sea más específico, por favor. El dolor es continuo o va por retortijones?',
        mood: 'indagatorio',
        choices: [
          {
            id: 'c_med_clarified',
            text: 'Es un pinchazo continuo en la parte baja derecha. Si me toco o salto, se intensifica mucho.',
            textEn: 'It is a continuous stabbing pain in the lower right area. If I touch it or jump, it intensifies a lot.',
            toneRating: 'optimal',
            toneLabel: 'Signo Clínico Clave (Blumberg)',
            register: 'claro y directo',
            feedback: 'Points directly to peritoneal irritation (rebound tenderness). Essential life skill when abroad.',
            points: 25,
            nextNodeId: 'node_med_palpation'
          }
        ]
      },
      node_med_palpation: {
        id: 'node_med_palpation',
        speaker: 'Dra. Navarro',
        spanish: 'Entendido. Voy a palpar suavemente la zona... Dígame si le duele al soltar de golpe. Y muy importante: ¿es usted alérgico a algún antibiótico como la penicilina?',
        english: 'Understood. I am going to palpate the area gently... Tell me if it hurts when I release suddenly. And very importantly: are you allergic to any antibiotic like penicillin?',
        audioText: 'Entendido. Voy a palpar suavemente la zona. Dígame si le duele al soltar de golpe. Es usted alérgico a la penicilina?',
        mood: 'alerta diagnóstica',
        choices: [
          {
            id: 'c_med_allergy_clear',
            text: '¡Ay! Sí, duele mucho más al soltar. Y no, doctora, no tengo ninguna alergia conocida a medicamentos.',
            textEn: 'Ouch! Yes, it hurts much more upon release. And no, doctor, I have no known allergies to medications.',
            toneRating: 'optimal',
            toneLabel: 'Respuesta Rápida y Vital',
            register: 'médico claro',
            feedback: 'Clear reporting of allergy status is critical before any intravenous antibiotic or painkiller protocol.',
            points: 25,
            nextNodeId: 'node_med_end_diagnosis'
          }
        ]
      },
      node_med_end_diagnosis: {
        id: 'node_med_end_diagnosis',
        speaker: 'Dra. Navarro',
        spanish: 'Tenemos una sospecha clara de apendicitis incipiente. Vamos a canalizar una vía para analgésicos y hacerle una ecografía abdominal de urgencia de inmediato. Tranquilo, está en muy buenas manos.',
        english: 'We have a clear suspicion of early appendicitis. We are going to place an IV line for painkillers and perform an urgent abdominal ultrasound right away. Stay calm, you are in very good hands.',
        audioText: 'Tenemos una sospecha clara de apendicitis incipiente. Vamos a canalizar una vía y hacer una ecografía.',
        mood: 'tranquilizador y eficiente',
        isTerminal: true,
        terminalOutcome: {
          success: true,
          badge: '🩺 Comunicación Sanitaria de Precisión',
          summary: 'You accurately communicated severe symptoms, distinguished pain types, handled allergy safety checks, and understood critical emergency medical Spanish.'
        }
      }
    }
  },

  {
    id: 'carreras_clandestinas',
    title: 'El Circuito Nocturno · La Carrera Clandestina',
    titleEn: 'The Midnight Circuit · Underground Street Racing Stakes',
    category: 'Culpables Drama',
    categoryLabel: 'Novela YA · Acción y Adrenalina',
    level: 'B2',
    register: 'callejero / alta tensión',
    registerLabel: 'Jerga callejera juvenil & apuestas de riesgo',
    location: 'Muelles abandonados de San Pedro, Costa de California',
    coverImage: '🏁',
    summary: 'Engines roaring in the midnight mist. Ronnie, the ruthless coordinator of the illegal races, approaches you by the hood of the tuned Mustang. Word has spread that you know how to drive. He tests your nerve.',
    interlocutor: {
      name: 'Ronnie',
      role: 'Organizador de las carreras clandestinas de San Pedro',
      roleEn: 'Underground Race Coordinator & Street Bookie',
      avatarEmoji: '🏎️',
      accentColor: '#8B5CF6',
      bio: 'Cynical, street-smart, respects only two things: cold cash and drivers who don\'t flinch when engines redline at 7,000 RPM.'
    },
    rootNodeId: 'node_race_meet',
    nodes: {
      node_race_meet: {
        id: 'node_race_meet',
        speaker: 'Ronnie',
        spanish: 'Mira quién ha tenido agallas para asomarse por aquí. Dicen que sabes meter marchas, pero en este asfalto las palabritas no valen un pimiento. Son mil pavos de fianza para entrar en parrilla. ¿Los tienes o solo has venido a chulear?',
        english: 'Look who had the guts to show their face around here. They say you know how to shift gears, but on this asphalt little words aren\'t worth a damn. It\'s a thousand bucks entry deposit to get on the grid. Do you have it or did you just come to show off?',
        audioText: 'Mira quién ha tenido agallas para asomarse por aquí. Son mil pavos de fianza para entrar en parrilla.',
        mood: 'desafiante y provocador',
        choices: [
          {
            id: 'c_race_cold_cash',
            text: 'Aquí está la pasta, Ronnie. Guarda la cháchara y dime contra qué cacharro me toca correr en la recta.',
            textEn: 'Here is the cash, Ronnie. Save the small talk and tell me what piece of junk I\'m racing on the straight.',
            toneRating: 'optimal',
            toneLabel: 'Auténtica Jerga Callejera (Culpa mía)',
            register: 'callejero fluido',
            feedback: 'Flawless slang: "la pasta" (money/cash), "guardarse la cháchara" (save the chatter), "cacharro" (clunker/car). Instant street cred.',
            points: 30,
            nextNodeId: 'node_race_grid'
          },
          {
            id: 'c_race_polite',
            text: 'Buenas noches, caballero. He venido a participar de manera reglamentaria en la competición automovilística.',
            textEn: 'Good evening, gentleman. I have come to participate in a regulated manner in the automobile competition.',
            toneRating: 'inappropriate_register',
            toneLabel: 'Completamente Fuera de Lugar',
            register: 'formal ridículo',
            feedback: 'Calling an illegal street racing bookie "caballero" in a warehouse will make everyone think you are an undercover cop.',
            points: 0,
            nextNodeId: 'node_race_mockery'
          }
        ]
      },
      node_race_mockery: {
        id: 'node_race_mockery',
        speaker: 'Ronnie',
        spanish: '¿"Caballero"? ¿"Competición reglamentaria"? ¡Jajaja! Muchachos, ¡mirad quién nos ha mandado la policía secreta! Lárgate antes de que te quedes sin coche, pardillo.',
        english: '"Gentleman"? "Regulated competition"? Hahaha! Boys, look who the secret police sent us! Beat it before you lose your car, sucker.',
        audioText: 'Caballero? Competición reglamentaria? Muchachos, mirad quién nos ha mandado la policía secreta.',
        mood: 'burlón peligroso',
        choices: [
          {
            id: 'c_race_recover',
            text: 'Trágate tus risitas, Ronnie. Aquí tienes los mil dólares en mano. Ponme en la línea de salida y veamos si te ríes tanto en la meta.',
            textEn: 'Swallow your giggles, Ronnie. Here are the thousand dollars in hand. Put me on the start line and let us see if you laugh as much at the finish.',
            toneRating: 'optimal',
            toneLabel: 'Giro de Autoridad Callejera',
            register: 'desafiante firme',
            feedback: 'Uses imperative "trágate" and shows the money physically. Shuts down the mockery instantly.',
            points: 25,
            nextNodeId: 'node_race_grid'
          }
        ]
      },
      node_race_grid: {
        id: 'node_race_grid',
        speaker: 'Ronnie',
        spanish: 'Vaya, vaya... Conque tenemos piloto con sangre fría. Corres contra el Nissan plateado de Héctor. Tres cuartos de milla, sin frenos en la curva del muelle. Quien suelte el acelerador primero, pierde la pasta. ¿Trato hecho?',
        english: 'Well, well... So we have a cold-blooded driver. You race against Héctor\'s silver Nissan. Three-quarters of a mile, no brakes on the dock turn. Whoever lifts off the gas first loses the cash. Deal done?',
        audioText: 'Corres contra el Nissan plateado de Héctor. Tres cuartos de milla, sin frenos en la curva del muelle.',
        mood: 'adrenalina pura',
        choices: [
          {
            id: 'c_race_accept',
            text: 'Trato hecho. Dile a Héctor que se prepare para tragar el humo de mis tubos de escape.',
            textEn: 'Deal done. Tell Héctor to get ready to swallow the smoke from my exhaust pipes.',
            toneRating: 'optimal',
            toneLabel: 'Remate de Novela Juvenil',
            register: 'callejero épico',
            feedback: 'The ultimate high-octane YA ending. Directly evokes the racing thrill chapters of Culpa mía.',
            points: 30,
            nextNodeId: 'node_race_end_victory'
          }
        ]
      },
      node_race_end_victory: {
        id: 'node_race_end_victory',
        speaker: 'Ronnie',
        spanish: '¡Luz verde en diez segundos! ¡Que rujan los motores, San Pedro!',
        english: 'Green light in ten seconds! Let the engines roar, San Pedro!',
        audioText: 'Luz verde en diez segundos. Que rujan los motores!',
        mood: 'explosivo',
        isTerminal: true,
        terminalOutcome: {
          success: true,
          badge: '🏁 Reina del Asfalto Clandestino',
          summary: 'You navigated high-stakes street slang, held your nerve under aggressive peer provocation, and spoke the authentic youth dialect of underground street racing fiction.'
        }
      }
    }
  }
];

/**
 * ROMANCE_IDIOMS_DATABASE
 * Interactive index of colloquial Spanish expressions from Culpa mía,
 * young adult drama, and modern Madrid/Latin American street life.
 */
export const ROMANCE_IDIOMS_DATABASE = [
  {
    id: 'narices',
    idiom: 'Estar hasta las narices',
    literal: 'To be up to the nostrils',
    meaning: 'To be fed up / sick and tired to death of someone or something',
    novelExample: '«¡Estoy hasta las narices de que me trates como si fuera una niña pequeña, Nick!»',
    novelExampleEn: '"I am fed up to the teeth with you treating me as if I were a little girl, Nick!"',
    category: 'Conflict & Anger',
    register: 'Coloquial diario',
    cefr: 'B1',
    breakdown: 'Very frequent in Iberian Spanish. Stronger than "estar harto", but completely acceptable in family/novel dialogue.'
  },
  {
    id: 'vuelco_corazon',
    idiom: 'Dar un vuelco el corazón',
    literal: 'For the heart to do a somersault/flip',
    meaning: 'One\'s heart skips a beat / a sudden jolt of intense shock or romantic flutter',
    novelExample: '«Cuando sus dedos rozaron mi muñeca en la oscuridad, me dio un vuelco el corazón.»',
    novelExampleEn: '"When his fingers brushed my wrist in the dark, my heart skipped a violent beat."',
    category: 'Romantic Tension',
    register: 'Literario / Emocional',
    cefr: 'B1',
    breakdown: 'Classic literary motif in romance fiction. Uses impersonal verb structure: "me dio un vuelco el corazón" (my heart jumped).'
  },
  {
    id: 'nervios',
    idiom: 'Poner de los nervios',
    literal: 'To put (someone) of the nerves',
    meaning: 'To get on someone\'s nerves / drive someone crazy with annoyance or anxiety',
    novelExample: '«Esa risita de autosuficiencia que pone Nick me pone de los nervios.»',
    novelExampleEn: '"That self-satisfied little smirk Nick puts on drives me up the wall."',
    category: 'Banter & Friction',
    register: 'Coloquial',
    cefr: 'A2-B1',
    breakdown: 'Requires direct object pronoun: "me pone de los nervios", "te pone de los nervios", "le pone de los nervios".'
  },
  {
    id: 'dar_la_cara',
    idiom: 'Dar la cara',
    literal: 'To give the face',
    meaning: 'To stand up, take responsibility, or confront someone directly instead of hiding',
    novelExample: '«Si la has liado en la carrera, al menos ten la decencia de dar la cara ante tu padre.»',
    novelExampleEn: '"If you messed up at the race, at least have the decency to face the music before your father."',
    category: 'Conflict & Integrity',
    register: 'Estándar / Frecuente',
    cefr: 'B1',
    breakdown: 'Essential moral verb in Spanish drama: "dar la cara por alguien" (to stick one\'s neck out for someone).'
  },
  {
    id: 'hacerse_el_duro',
    idiom: 'Hacerse el duro / la dura',
    literal: 'To make oneself the hard one',
    meaning: 'To play tough / play hard to get / pretend not to care',
    novelExample: '«No te hagas el duro conmigo, Nicholas; sé perfectamente que estás preocupado.»',
    novelExampleEn: '"Don\'t play tough with me, Nicholas; I know perfectly well that you are worried."',
    category: 'Romantic Tension',
    register: 'Coloquial',
    cefr: 'B1',
    breakdown: 'Reflexive construction: "hacerse + adjetivo" means acting or pretending to possess a certain demeanor.'
  },
  {
    id: 'costar_ojo_cara',
    idiom: 'Costar un ojo de la cara',
    literal: 'To cost an eye of the face',
    meaning: 'To cost an arm and a leg / to be outrageously expensive',
    novelExample: '«El coche que Nick guarda en el garaje privado debe de haberle costado un ojo de la cara.»',
    novelExampleEn: '"The sports car Nick keeps in the private garage must have cost him an arm and a leg."',
    category: 'Lifestyle & Status',
    register: 'Coloquial común',
    cefr: 'A2-B1',
    breakdown: 'Identical semantic weight to English "cost an arm and a leg". Spanish uses the eye instead of the arm.'
  },
  {
    id: 'pelos_en_la_lengua',
    idiom: 'No tener pelos en la lengua',
    literal: 'To not have hairs on the tongue',
    meaning: 'To speak one\'s mind frankly without mincing words',
    novelExample: '«Noah no tiene pelos en la lengua; le soltó a Nick cuatro verdades a la cara sin pestañear.»',
    novelExampleEn: '"Noah doesn\'t mince words; she told Nick four harsh truths straight to his face without blinking."',
    category: 'Personality',
    register: 'Expresivo',
    cefr: 'B1',
    breakdown: 'High praise for assertive characters in Spanish culture.'
  },
  {
    id: 'perder_los_papeles',
    idiom: 'Perder los papeles',
    literal: 'To lose the papers',
    meaning: 'To lose one\'s temper / lose one\'s composure / flip out',
    novelExample: '«Por primera vez en meses vi a Nick perder los papeles y golpear el volante con furia.»',
    novelExampleEn: '"For the first time in months I saw Nick lose his cool and smash the steering wheel in fury."',
    category: 'High Drama',
    register: 'Frecuente',
    cefr: 'B1',
    breakdown: 'Originated in bureaucracy (losing one\'s legal identity documents), evolved into losing emotional sanity.'
  },
  {
    id: 'ir_al_grano',
    idiom: 'Ir al grano',
    literal: 'To go to the grain',
    meaning: 'To get straight to the point / stop beating around the bush',
    novelExample: '«Deja los rodeos y ve al grano: ¿qué quieres de mí a estas horas?»',
    novelExampleEn: '"Stop beating around the bush and get straight to the point: what do you want from me at this hour?"',
    category: 'Dialogue & Banter',
    register: 'Común',
    cefr: 'A2-B1',
    breakdown: 'Agriculture origin: separating wheat grain from chaff. Very frequent imperative: "¡Ve al grano!"'
  },
  {
    id: 'meter_la_pata',
    idiom: 'Meter la pata',
    literal: 'To put the animal paw in',
    meaning: 'To put one\'s foot in one\'s mouth / to screw up / to make a blunder',
    novelExample: '«En cuanto mencioné el nombre de su exnovia, supe que había metido la pata hasta el fondo.»',
    novelExampleEn: '"The moment I mentioned his ex-girlfriend\'s name, I knew I had put my foot right into it."',
    category: 'Social Blunders',
    register: 'Coloquial',
    cefr: 'A2',
    breakdown: 'Hunting origin: an animal getting its paw trapped. Extremely common across Spain and Latin America.'
  },
  {
    id: 'tomar_el_pelo',
    idiom: 'Tomar el pelo',
    literal: 'To take the hair',
    meaning: 'To pull someone\'s leg / to tease / to mock someone gently or deceptively',
    novelExample: '«¿Me estás tomando el pelo o me estás diciendo la verdad en serio?»',
    novelExampleEn: '"Are you pulling my leg or are you seriously telling me the truth?"',
    category: 'Banter & Friction',
    register: 'Coloquial',
    cefr: 'A2-B1',
    breakdown: 'Always takes indirect pronoun: "¿Me estás tomando el pelo?", "No le tomes el pelo al camarero."'
  },
  {
    id: 'importar_un_comino',
    idiom: 'Importar un comino / un rábano',
    literal: 'To matter a cumin seed / a radish',
    meaning: 'To not give a damn / to not care in the slightest',
    novelExample: '«Me importa un comino lo que piensen tus amiguitos del club; yo no voy a esa fiesta.»',
    novelExampleEn: '"I don\'t give a damn what your club buddies think; I am not going to that party."',
    category: 'Defiance & Pride',
    register: 'Coloquial enfático',
    cefr: 'B1',
    breakdown: 'Cumin seeds and radishes were historically worthless vegetables. Polite alternative to vulgar expressions.'
  }
];
