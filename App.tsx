import { useEffect, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Tab = 'Today' | 'Learn' | 'Reference' | 'Progress' | 'Profile';
type Level = 1 | 2;
type StudyCategory = 'Nouns' | 'Verbs' | 'Participles' | 'Eimi';
type VerbVoice = 'Active' | 'Middle/passive' | 'Middle' | 'Passive';
type Question = {
  declension: string;
  grammaticalCase: string;
  number: 'Singular' | 'Plural';
  gender: 'Feminine' | 'Masculine' | 'Neuter';
  answer: string;
  options: string[];
};

const tabs: Tab[] = ['Today', 'Learn', 'Reference', 'Progress', 'Profile'];

// Level 1 introduces the first-declension eta pattern and second-declension
// masculine and neuter patterns. Endings are presented without an article.
const questions: Question[] = [
  { declension: 'First', grammaticalCase: 'Nominative', number: 'Singular', gender: 'Feminine', answer: 'η', options: ['η', 'ης', 'ῃ', 'ην'] },
  { declension: 'First', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Feminine', answer: 'ης', options: ['η', 'ης', 'ῃ', 'ην'] },
  { declension: 'First', grammaticalCase: 'Dative', number: 'Singular', gender: 'Feminine', answer: 'ῃ', options: ['η', 'ης', 'ῃ', 'ην'] },
  { declension: 'First', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Feminine', answer: 'ην', options: ['η', 'ης', 'ῃ', 'ην'] },
  { declension: 'First', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Feminine', answer: 'αι', options: ['αι', 'ων', 'αις', 'ας'] },
  { declension: 'First', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Feminine', answer: 'ων', options: ['αι', 'ων', 'αις', 'ας'] },
  { declension: 'First', grammaticalCase: 'Dative', number: 'Plural', gender: 'Feminine', answer: 'αις', options: ['αι', 'ων', 'αις', 'ας'] },
  { declension: 'First', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Feminine', answer: 'ας', options: ['αι', 'ων', 'αις', 'ας'] },
  { declension: 'Second', grammaticalCase: 'Nominative', number: 'Singular', gender: 'Masculine', answer: 'ος', options: ['ος', 'ου', 'ῳ', 'ον'] },
  { declension: 'Second', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Masculine', answer: 'ου', options: ['ος', 'ου', 'ῳ', 'ον'] },
  { declension: 'Second', grammaticalCase: 'Dative', number: 'Singular', gender: 'Masculine', answer: 'ῳ', options: ['ος', 'ου', 'ῳ', 'ον'] },
  { declension: 'Second', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Masculine', answer: 'ον', options: ['ος', 'ου', 'ῳ', 'ον'] },
  { declension: 'Second', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Masculine', answer: 'οι', options: ['οι', 'ων', 'οις', 'ους'] },
  { declension: 'Second', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Masculine', answer: 'ων', options: ['οι', 'ων', 'οις', 'ους'] },
  { declension: 'Second', grammaticalCase: 'Dative', number: 'Plural', gender: 'Masculine', answer: 'οις', options: ['οι', 'ων', 'οις', 'ους'] },
  { declension: 'Second', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Masculine', answer: 'ους', options: ['οι', 'ων', 'οις', 'ους'] },
  { declension: 'Second', grammaticalCase: 'Nominative', number: 'Singular', gender: 'Neuter', answer: 'ον', options: ['ον', 'ου', 'ῳ', 'α'] },
  { declension: 'Second', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Neuter', answer: 'ου', options: ['ον', 'ου', 'ῳ', 'α'] },
  { declension: 'Second', grammaticalCase: 'Dative', number: 'Singular', gender: 'Neuter', answer: 'ῳ', options: ['ον', 'ου', 'ῳ', 'α'] },
  { declension: 'Second', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Neuter', answer: 'ον', options: ['ον', 'ου', 'ῳ', 'α'] },
  { declension: 'Second', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Neuter', answer: 'α', options: ['α', 'ων', 'οις', 'ον'] },
  { declension: 'Second', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Neuter', answer: 'ων', options: ['α', 'ων', 'οις', 'ον'] },
  { declension: 'Second', grammaticalCase: 'Dative', number: 'Plural', gender: 'Neuter', answer: 'οις', options: ['α', 'ων', 'οις', 'ον'] },
  { declension: 'Second', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Neuter', answer: 'α', options: ['α', 'ων', 'οις', 'ον'] },
];

type NounQuestion = {
  lemma: string;
  meaning: string;
  declension: string;
  grammaticalCase: string;
  number: 'Singular' | 'Plural';
  gender: 'Feminine' | 'Masculine' | 'Neuter';
  answer: string;
  options: string[];
};

// Level 2 moves from identifying endings to recognizing complete noun forms.
// These forms are intentionally drawn from common NT vocabulary and cover all
// productive declension/gender combinations (first declension has no neuters).
const levelTwoQuestions: NounQuestion[] = [
  { lemma: 'ἡμέρα', meaning: 'day', declension: 'First', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Feminine', answer: 'ἡμέρας', options: ['ἡμέρας', 'ἡμέρᾳ', 'ἡμέραν', 'ἡμέραι'] },
  { lemma: 'ἐκκλησία', meaning: 'assembly, church', declension: 'First', grammaticalCase: 'Dative', number: 'Singular', gender: 'Feminine', answer: 'ἐκκλησίᾳ', options: ['ἐκκλησία', 'ἐκκλησίας', 'ἐκκλησίᾳ', 'ἐκκλησίαν'] },
  { lemma: 'ἀγάπη', meaning: 'love', declension: 'First', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Feminine', answer: 'ἀγάπην', options: ['ἀγάπη', 'ἀγάπης', 'ἀγάπῃ', 'ἀγάπην'] },
  { lemma: 'γραφή', meaning: 'writing, Scripture', declension: 'First', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Feminine', answer: 'γραφαί', options: ['γραφή', 'γραφῆς', 'γραφαί', 'γραφάς'] },
  { lemma: 'καρδία', meaning: 'heart', declension: 'First', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Feminine', answer: 'καρδιῶν', options: ['καρδίαι', 'καρδιῶν', 'καρδίαις', 'καρδίας'] },
  { lemma: 'φωνή', meaning: 'voice', declension: 'First', grammaticalCase: 'Dative', number: 'Plural', gender: 'Feminine', answer: 'φωναῖς', options: ['φωναί', 'φωνῶν', 'φωναῖς', 'φωνάς'] },
  { lemma: 'ζωή', meaning: 'life', declension: 'First', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Feminine', answer: 'ζωάς', options: ['ζωαί', 'ζωῶν', 'ζωαῖς', 'ζωάς'] },
  { lemma: 'μαθητής', meaning: 'disciple, learner', declension: 'First', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Masculine', answer: 'μαθητοῦ', options: ['μαθητής', 'μαθητοῦ', 'μαθητῇ', 'μαθητήν'] },
  { lemma: 'προφήτης', meaning: 'prophet', declension: 'First', grammaticalCase: 'Dative', number: 'Singular', gender: 'Masculine', answer: 'προφήτῃ', options: ['προφήτης', 'προφήτου', 'προφήτῃ', 'προφήτην'] },
  { lemma: 'στρατιώτης', meaning: 'soldier', declension: 'First', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Masculine', answer: 'στρατιώτην', options: ['στρατιώτης', 'στρατιώτου', 'στρατιώτῃ', 'στρατιώτην'] },
  { lemma: 'νεανίας', meaning: 'young man', declension: 'First', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Masculine', answer: 'νεανίαι', options: ['νεανίας', 'νεανιῶν', 'νεανίαις', 'νεανίαι'] },
  { lemma: 'τελώνης', meaning: 'tax collector', declension: 'First', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Masculine', answer: 'τελωνῶν', options: ['τελῶναι', 'τελωνῶν', 'τελώναις', 'τελώνας'] },
  { lemma: 'Ἰούδας', meaning: 'Judas', declension: 'First', grammaticalCase: 'Dative', number: 'Singular', gender: 'Masculine', answer: 'Ἰούδᾳ', options: ['Ἰούδας', 'Ἰούδα', 'Ἰούδᾳ', 'Ἰούδαν'] },
  { lemma: 'πολίτης', meaning: 'citizen', declension: 'First', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Masculine', answer: 'πολίτας', options: ['πολῖται', 'πολιτῶν', 'πολίταις', 'πολίτας'] },
  { lemma: 'λόγος', meaning: 'word, message', declension: 'Second', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Masculine', answer: 'λόγου', options: ['λόγος', 'λόγου', 'λόγῳ', 'λόγον'] },
  { lemma: 'ἄνθρωπος', meaning: 'person', declension: 'Second', grammaticalCase: 'Dative', number: 'Singular', gender: 'Masculine', answer: 'ἀνθρώπῳ', options: ['ἄνθρωπος', 'ἀνθρώπου', 'ἀνθρώπῳ', 'ἄνθρωπον'] },
  { lemma: 'θεός', meaning: 'God, god', declension: 'Second', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Masculine', answer: 'θεόν', options: ['θεός', 'θεοῦ', 'θεῷ', 'θεόν'] },
  { lemma: 'κύριος', meaning: 'lord, master', declension: 'Second', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Masculine', answer: 'κύριοι', options: ['κύριοι', 'κυρίων', 'κυρίοις', 'κυρίους'] },
  { lemma: 'κόσμος', meaning: 'world', declension: 'Second', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Masculine', answer: 'κόσμων', options: ['κόσμοι', 'κόσμων', 'κόσμοις', 'κόσμους'] },
  { lemma: 'υἱός', meaning: 'son', declension: 'Second', grammaticalCase: 'Dative', number: 'Plural', gender: 'Masculine', answer: 'υἱοῖς', options: ['υἱοί', 'υἱῶν', 'υἱοῖς', 'υἱούς'] },
  { lemma: 'δοῦλος', meaning: 'servant, slave', declension: 'Second', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Masculine', answer: 'δούλους', options: ['δοῦλοι', 'δούλων', 'δούλοις', 'δούλους'] },
  { lemma: 'ὁδός', meaning: 'road, way', declension: 'Second', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Feminine', answer: 'ὁδοῦ', options: ['ὁδός', 'ὁδοῦ', 'ὁδῷ', 'ὁδόν'] },
  { lemma: 'παρθένος', meaning: 'virgin', declension: 'Second', grammaticalCase: 'Dative', number: 'Singular', gender: 'Feminine', answer: 'παρθένῳ', options: ['παρθένος', 'παρθένου', 'παρθένῳ', 'παρθένον'] },
  { lemma: 'βίβλος', meaning: 'book, scroll', declension: 'Second', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Feminine', answer: 'βίβλον', options: ['βίβλος', 'βίβλου', 'βίβλῳ', 'βίβλον'] },
  { lemma: 'νόσος', meaning: 'illness', declension: 'Second', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Feminine', answer: 'νόσοι', options: ['νόσοι', 'νόσων', 'νόσοις', 'νόσους'] },
  { lemma: 'ἔρημος', meaning: 'wilderness', declension: 'Second', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Feminine', answer: 'ἐρήμων', options: ['ἔρημοι', 'ἐρήμων', 'ἐρήμοις', 'ἐρήμους'] },
  { lemma: 'ἄμπελος', meaning: 'vine', declension: 'Second', grammaticalCase: 'Dative', number: 'Plural', gender: 'Feminine', answer: 'ἀμπέλοις', options: ['ἄμπελοι', 'ἀμπέλων', 'ἀμπέλοις', 'ἀμπέλους'] },
  { lemma: 'νῆσος', meaning: 'island', declension: 'Second', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Feminine', answer: 'νήσους', options: ['νῆσοι', 'νήσων', 'νήσοις', 'νήσους'] },
  { lemma: 'ἔργον', meaning: 'work, deed', declension: 'Second', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Neuter', answer: 'ἔργου', options: ['ἔργον', 'ἔργου', 'ἔργῳ', 'ἔργα'] },
  { lemma: 'τέκνον', meaning: 'child', declension: 'Second', grammaticalCase: 'Dative', number: 'Singular', gender: 'Neuter', answer: 'τέκνῳ', options: ['τέκνον', 'τέκνου', 'τέκνῳ', 'τέκνα'] },
  { lemma: 'δῶρον', meaning: 'gift', declension: 'Second', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Neuter', answer: 'δῶρα', options: ['δῶρα', 'δώρων', 'δώροις', 'δῶρον'] },
  { lemma: 'σημεῖον', meaning: 'sign', declension: 'Second', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Neuter', answer: 'σημείων', options: ['σημεῖα', 'σημείων', 'σημείοις', 'σημεῖον'] },
  { lemma: 'πλοῖον', meaning: 'boat, ship', declension: 'Second', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Neuter', answer: 'πλοῖα', options: ['πλοῖα', 'πλοίων', 'πλοίοις', 'πλοῖον'] },
  { lemma: 'πρόσωπον', meaning: 'face, person', declension: 'Second', grammaticalCase: 'Dative', number: 'Plural', gender: 'Neuter', answer: 'προσώποις', options: ['πρόσωπα', 'προσώπων', 'προσώποις', 'πρόσωπον'] },
  { lemma: 'ἱμάτιον', meaning: 'garment', declension: 'Second', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Neuter', answer: 'ἱματίου', options: ['ἱμάτιον', 'ἱματίου', 'ἱματίῳ', 'ἱμάτια'] },
  { lemma: 'πατήρ', meaning: 'father', declension: 'Third', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Masculine', answer: 'πατρός', options: ['πατήρ', 'πατρός', 'πατρί', 'πατέρα'] },
  { lemma: 'ἀνήρ', meaning: 'man, husband', declension: 'Third', grammaticalCase: 'Dative', number: 'Singular', gender: 'Masculine', answer: 'ἀνδρί', options: ['ἀνήρ', 'ἀνδρός', 'ἀνδρί', 'ἄνδρα'] },
  { lemma: 'βασιλεύς', meaning: 'king', declension: 'Third', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Masculine', answer: 'βασιλέα', options: ['βασιλεύς', 'βασιλέως', 'βασιλεῖ', 'βασιλέα'] },
  { lemma: 'ἄρχων', meaning: 'ruler', declension: 'Third', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Masculine', answer: 'ἄρχοντες', options: ['ἄρχοντες', 'ἀρχόντων', 'ἄρχουσιν', 'ἄρχοντας'] },
  { lemma: 'ἱερεύς', meaning: 'priest', declension: 'Third', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Masculine', answer: 'ἱερέων', options: ['ἱερεῖς', 'ἱερέων', 'ἱερεῦσιν', 'ἱερέας'] },
  { lemma: 'ποιμήν', meaning: 'shepherd', declension: 'Third', grammaticalCase: 'Dative', number: 'Plural', gender: 'Masculine', answer: 'ποιμέσιν', options: ['ποιμένες', 'ποιμένων', 'ποιμέσιν', 'ποιμένας'] },
  { lemma: 'ἡγεμών', meaning: 'governor', declension: 'Third', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Masculine', answer: 'ἡγεμόνα', options: ['ἡγεμών', 'ἡγεμόνος', 'ἡγεμόνι', 'ἡγεμόνα'] },
  { lemma: 'γυνή', meaning: 'woman, wife', declension: 'Third', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Feminine', answer: 'γυναικός', options: ['γυνή', 'γυναικός', 'γυναικί', 'γυναῖκα'] },
  { lemma: 'πόλις', meaning: 'city', declension: 'Third', grammaticalCase: 'Dative', number: 'Singular', gender: 'Feminine', answer: 'πόλει', options: ['πόλις', 'πόλεως', 'πόλει', 'πόλιν'] },
  { lemma: 'πίστις', meaning: 'faith, trust', declension: 'Third', grammaticalCase: 'Accusative', number: 'Singular', gender: 'Feminine', answer: 'πίστιν', options: ['πίστις', 'πίστεως', 'πίστει', 'πίστιν'] },
  { lemma: 'χάρις', meaning: 'grace, favor', declension: 'Third', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Feminine', answer: 'χάριτες', options: ['χάριτες', 'χαρίτων', 'χάρισιν', 'χάριτας'] },
  { lemma: 'ἐλπίς', meaning: 'hope', declension: 'Third', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Feminine', answer: 'ἐλπίδων', options: ['ἐλπίδες', 'ἐλπίδων', 'ἐλπίσιν', 'ἐλπίδας'] },
  { lemma: 'σάρξ', meaning: 'flesh', declension: 'Third', grammaticalCase: 'Dative', number: 'Singular', gender: 'Feminine', answer: 'σαρκί', options: ['σάρξ', 'σαρκός', 'σαρκί', 'σάρκα'] },
  { lemma: 'δύναμις', meaning: 'power', declension: 'Third', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Feminine', answer: 'δυνάμεις', options: ['δύναμιν', 'δυνάμεων', 'δυνάμεσιν', 'δυνάμεις'] },
  { lemma: 'ὄνομα', meaning: 'name', declension: 'Third', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Neuter', answer: 'ὀνόματος', options: ['ὄνομα', 'ὀνόματος', 'ὀνόματι', 'ὀνόματα'] },
  { lemma: 'σῶμα', meaning: 'body', declension: 'Third', grammaticalCase: 'Dative', number: 'Singular', gender: 'Neuter', answer: 'σώματι', options: ['σῶμα', 'σώματος', 'σώματι', 'σώματα'] },
  { lemma: 'πνεῦμα', meaning: 'spirit, wind', declension: 'Third', grammaticalCase: 'Nominative', number: 'Plural', gender: 'Neuter', answer: 'πνεύματα', options: ['πνεύματα', 'πνευμάτων', 'πνεύμασιν', 'πνεῦμα'] },
  { lemma: 'αἷμα', meaning: 'blood', declension: 'Third', grammaticalCase: 'Genitive', number: 'Plural', gender: 'Neuter', answer: 'αἱμάτων', options: ['αἵματα', 'αἱμάτων', 'αἵμασιν', 'αἷμα'] },
  { lemma: 'γένος', meaning: 'kind, race', declension: 'Third', grammaticalCase: 'Accusative', number: 'Plural', gender: 'Neuter', answer: 'γένη', options: ['γένη', 'γενῶν', 'γένεσιν', 'γένους'] },
  { lemma: 'μέρος', meaning: 'part, share', declension: 'Third', grammaticalCase: 'Dative', number: 'Plural', gender: 'Neuter', answer: 'μέρεσιν', options: ['μέρη', 'μερῶν', 'μέρεσιν', 'μέρος'] },
  { lemma: 'τέλος', meaning: 'end, goal', declension: 'Third', grammaticalCase: 'Genitive', number: 'Singular', gender: 'Neuter', answer: 'τέλους', options: ['τέλος', 'τέλους', 'τέλει', 'τέλη'] },
];

function shuffle<T>(items: T[]) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function shuffledPracticeQuestions<T extends { options: string[] }>(items: T[]) {
  return shuffle(items).map((question) => {
    const randomized = { ...question, options: shuffle(question.options) };
    if ('endingOptions' in question) {
      const endingQuestion = question as T & { endingOptions: string[] };
      return { ...randomized, endingOptions: shuffle(endingQuestion.endingOptions) } as T;
    }
    return randomized;
  });
}

function shuffledPracticeSet<T extends { answer: string; options: string[] }>(items: T[], useFullPool: boolean) {
  const fullPool = [...new Set(items.flatMap((question) => [question.answer, ...question.options]))];
  const questionsWithSixChoices = items.map((question) => {
    const questionFields = question as T & { tense?: string; voice?: string; gender?: string };
    const paradigmPool = useFullPool
      ? fullPool
      : [...new Set([
        ...question.options,
        ...items
          .filter((candidate) => {
            const candidateFields = candidate as T & { tense?: string; voice?: string; gender?: string };
            return questionFields.tense === candidateFields.tense
              && questionFields.voice === candidateFields.voice
              && questionFields.gender === candidateFields.gender;
          })
          .map((candidate) => candidate.answer),
      ])];
    const localDistractors = shuffle(paradigmPool.filter((form) => form !== question.answer));
    const fallbackDistractors = shuffle(fullPool.filter((form) => form !== question.answer && !paradigmPool.includes(form)));
    const distractors = [...localDistractors, ...fallbackDistractors].slice(0, 5);
    return { ...question, options: shuffle([question.answer, ...distractors]) };
  });
  return shuffledPracticeQuestions(questionsWithSixChoices);
}

type ParticipleQuestion = {
  tense: string;
  voice: string;
  grammaticalCase: string;
  number: 'Singular' | 'Plural';
  gender: 'Masculine' | 'Feminine' | 'Neuter';
  referenceForms: string;
  answer: string;
  ending: string;
  options: string[];
  endingOptions: string[];
};

type ParticipleGender = ParticipleQuestion['gender'];
type ParticipleParadigm = {
  tense: string;
  voice: string;
  referenceForms: string;
  endings: Record<ParticipleGender, string[]>;
  forms: Record<ParticipleGender, string[]>;
};

function participleForms(masculine: string, feminine: string, neuter: string): Record<ParticipleGender, string[]> {
  return {
    Masculine: masculine.split('|'),
    Feminine: feminine.split('|'),
    Neuter: neuter.split('|'),
  };
}

const participleTenseNames = ['Present', 'Future', 'Aorist', 'Perfect'];
const participleCases: [string, ParticipleQuestion['number']][] = [
  ['Nominative', 'Singular'], ['Genitive', 'Singular'], ['Dative', 'Singular'], ['Accusative', 'Singular'],
  ['Nominative', 'Plural'], ['Genitive', 'Plural'], ['Dative', 'Plural'], ['Accusative', 'Plural'],
];

const participleParadigms: ParticipleParadigm[] = [
  { tense: 'Present', voice: 'Active', referenceForms: 'λύων · λύουσα · λῦον', endings: {
    Masculine: ['-ων', '-οντος', '-οντι', '-οντα', '-οντες', '-όντων', '-ουσιν', '-οντας'],
    Feminine: ['-ουσα', '-ούσης', '-ούσῃ', '-ούσαν', '-οῦσαι', '-ουσῶν', '-ούσαις', '-ούσας'],
    Neuter: ['-ον', '-οντος', '-οντι', '-ον', '-οντα', '-όντων', '-ουσιν', '-οντα'],
  }, forms: participleForms(
    'λύων|λύοντος|λύοντι|λύοντα|λύοντες|λυόντων|λύουσιν|λύοντας',
    'λύουσα|λυούσης|λυούσῃ|λυούσαν|λυοῦσαι|λυουσῶν|λυούσαις|λυούσας',
    'λῦον|λύοντος|λύοντι|λῦον|λύοντα|λυόντων|λύουσιν|λύοντα',
  ) },
  { tense: 'Present', voice: 'Middle/passive', referenceForms: 'λυόμενος · λυομένη · λυόμενον', endings: {
    Masculine: ['-όμενος', '-ομένου', '-ομένῳ', '-όμενον', '-όμενοι', '-ομένων', '-ομένοις', '-ομένους'],
    Feminine: ['-ομένη', '-ομένης', '-ομένῃ', '-ομένην', '-όμεναι', '-ομένων', '-ομέναις', '-ομένας'],
    Neuter: ['-όμενον', '-ομένου', '-ομένῳ', '-όμενον', '-όμενα', '-ομένων', '-ομένοις', '-όμενα'],
  }, forms: participleForms(
    'λυόμενος|λυομένου|λυομένῳ|λυόμενον|λυόμενοι|λυομένων|λυομένοις|λυομένους',
    'λυομένη|λυομένης|λυομένῃ|λυομένην|λυόμεναι|λυομένων|λυομέναις|λυομένας',
    'λυόμενον|λυομένου|λυομένῳ|λυόμενον|λυόμενα|λυομένων|λυομένοις|λυόμενα',
  ) },
  { tense: 'Future', voice: 'Active', referenceForms: 'λύσων · λύσουσα · λῦσον', endings: {
    Masculine: ['-σων', '-σοντος', '-σοντι', '-σοντα', '-σοντες', '-σόντων', '-σουσι(ν)', '-σοντας'],
    Feminine: ['-σουσα', '-σούσης', '-σούσῃ', '-σουσαν', '-σουσαι', '-σουσῶν', '-σούσαις', '-σούσας'],
    Neuter: ['-σον', '-σοντος', '-σοντι', '-σον', '-σοντα', '-σόντων', '-σουσι(ν)', '-σοντα'],
  }, forms: participleForms(
    'λύσων|λύσοντος|λύσοντι|λύσοντα|λύσοντες|λυσόντων|λύσουσιν|λύσοντας',
    'λύσουσα|λυσούσης|λυσούσῃ|λυσούσαν|λυσοῦσαι|λυσουσῶν|λυσούσαις|λυσούσας',
    'λύσον|λύσοντος|λύσοντι|λύσον|λύσοντα|λυσόντων|λύσουσιν|λύσοντα',
  ) },
  { tense: 'Future', voice: 'Middle', referenceForms: 'λυσόμενος · λυσομένη · λυσόμενον', endings: {
    Masculine: ['-σόμενος', '-σομένου', '-σομένῳ', '-σόμενον', '-σόμενοι', '-σομένων', '-σομένοις', '-σομένους'],
    Feminine: ['-σομένη', '-σομένης', '-σομένῃ', '-σομένην', '-σόμεναι', '-σομένων', '-σομέναις', '-σομένας'],
    Neuter: ['-σόμενον', '-σομένου', '-σομένῳ', '-σόμενον', '-σόμενα', '-σομένων', '-σομένοις', '-σόμενα'],
  }, forms: participleForms(
    'λυσόμενος|λυσομένου|λυσομένῳ|λυσόμενον|λυσόμενοι|λυσομένων|λυσομένοις|λυσομένους',
    'λυσομένη|λυσομένης|λυσομένῃ|λυσομένην|λυσόμεναι|λυσομένων|λυσομέναις|λυσομένας',
    'λυσόμενον|λυσομένου|λυσομένῳ|λυσόμενον|λυσόμενα|λυσομένων|λυσομένοις|λυσόμενα',
  ) },
  { tense: 'Future', voice: 'Passive', referenceForms: 'λυθησόμενος · λυθησομένη · λυθησόμενον', endings: {
    Masculine: ['-θησόμενος', '-θησομένου', '-θησομένῳ', '-θησόμενον', '-θησόμενοι', '-θησομένων', '-θησομένοις', '-θησομένους'],
    Feminine: ['-θησομένη', '-θησομένης', '-θησομένῃ', '-θησομένην', '-θησόμεναι', '-θησομένων', '-θησομέναις', '-θησομένας'],
    Neuter: ['-θησόμενον', '-θησομένου', '-θησομένῳ', '-θησόμενον', '-θησόμενα', '-θησομένων', '-θησομένοις', '-θησόμενα'],
  }, forms: participleForms(
    'λυθησόμενος|λυθησομένου|λυθησομένῳ|λυθησόμενον|λυθησόμενοι|λυθησομένων|λυθησομένοις|λυθησομένους',
    'λυθησομένη|λυθησομένης|λυθησομένῃ|λυθησομένην|λυθησόμεναι|λυθησομένων|λυθησομέναις|λυθησομένας',
    'λυθησόμενον|λυθησομένου|λυθησομένῳ|λυθησόμενον|λυθησόμενα|λυθησομένων|λυθησομένοις|λυθησόμενα',
  ) },
  { tense: 'Aorist', voice: 'Active', referenceForms: 'λύσας · λύσασα · λῦσαν', endings: {
    Masculine: ['-σας', '-σαντος', '-σαντι', '-σαντα', '-σαντες', '-σάντων', '-σασι(ν)', '-σαντας'],
    Feminine: ['-σασα', '-σάσης', '-σάσῃ', '-σασαν', '-σασαι', '-σασῶν', '-σάσαις', '-σάσας'],
    Neuter: ['-σαν', '-σαντος', '-σαντι', '-σαν', '-σαντα', '-σάντων', '-σασι(ν)', '-σαντα'],
  }, forms: participleForms(
    'λύσας|λύσαντος|λύσαντι|λύσαντα|λύσαντες|λυσάντων|λύσασιν|λύσαντας',
    'λύσασα|λυσάσης|λυσάσῃ|λύσασαν|λύσασαι|λυσασῶν|λυσάσαις|λυσάσας',
    'λῦσαν|λύσαντος|λύσαντι|λῦσαν|λύσαντα|λυσάντων|λύσασιν|λύσαντα',
  ) },
  { tense: 'Aorist', voice: 'Middle', referenceForms: 'λυσάμενος · λυσαμένη · λυσάμενον', endings: {
    Masculine: ['-άμενος', '-αμένου', '-αμένῳ', '-άμενον', '-άμενοι', '-αμένων', '-αμένοις', '-αμένους'],
    Feminine: ['-αμένη', '-αμένης', '-αμένῃ', '-αμένην', '-άμεναι', '-αμένων', '-αμέναις', '-αμένας'],
    Neuter: ['-άμενον', '-αμένου', '-αμένῳ', '-άμενον', '-άμενα', '-αμένων', '-αμένοις', '-άμενα'],
  }, forms: participleForms(
    'λυσάμενος|λυσαμένου|λυσαμένῳ|λυσάμενον|λυσάμενοι|λυσαμένων|λυσαμένοις|λυσαμένους',
    'λυσαμένη|λυσαμένης|λυσαμένῃ|λυσαμένην|λυσάμεναι|λυσαμένων|λυσαμέναις|λυσαμένας',
    'λυσάμενον|λυσαμένου|λυσαμένῳ|λυσάμενον|λυσάμενα|λυσαμένων|λυσαμένοις|λυσάμενα',
  ) },
  { tense: 'Aorist', voice: 'Passive', referenceForms: 'λυθείς · λυθεῖσα · λυθέν', endings: {
    Masculine: ['-είς', '-έντος', '-έντι', '-έντα', '-έντες', '-έντων', '-εῖσι(ν)', '-έντας'],
    Feminine: ['-εῖσα', '-είσης', '-είσῃ', '-εῖσαν', '-εῖσαι', '-εισῶν', '-είσαις', '-είσας'],
    Neuter: ['-έν', '-έντος', '-έντι', '-έν', '-έντα', '-έντων', '-εῖσι(ν)', '-έντα'],
  }, forms: participleForms(
    'λυθείς|λυθέντος|λυθέντι|λυθέντα|λυθέντες|λυθέντων|λυθεῖσιν|λυθέντας',
    'λυθεῖσα|λυθείσης|λυθείσῃ|λυθεῖσαν|λυθεῖσαι|λυθεισῶν|λυθείσαις|λυθείσας',
    'λυθέν|λυθέντος|λυθέντι|λυθέν|λυθέντα|λυθέντων|λυθεῖσιν|λυθέντα',
  ) },
  { tense: 'Perfect', voice: 'Active', referenceForms: 'λελυκώς · λελυκυῖα · λελυκός', endings: {
    Masculine: ['-κώς', '-κότος', '-κότι', '-κότα', '-κότες', '-κότων', '-κόσι(ν)', '-κότας'],
    Feminine: ['-κυῖα', '-κυίας', '-κυίᾳ', '-κυῖαν', '-κυῖαι', '-κυιῶν', '-κυίαις', '-κυίας'],
    Neuter: ['-κός', '-κότος', '-κότι', '-κός', '-κότα', '-κότων', '-κόσι(ν)', '-κότα'],
  }, forms: participleForms(
    'λελυκώς|λελυκότος|λελυκότι|λελυκότα|λελυκότες|λελυκότων|λελυκόσιν|λελυκότας',
    'λελυκυῖα|λελυκυίας|λελυκυίᾳ|λελυκυῖαν|λελυκυῖαι|λελυκυιῶν|λελυκυίαις|λελυκυίας',
    'λελυκός|λελυκότος|λελυκότι|λελυκός|λελυκότα|λελυκότων|λελυκόσιν|λελυκότα',
  ) },
  { tense: 'Perfect', voice: 'Middle/passive', referenceForms: 'λελυμένος · λελυμένη · λελυμένον', endings: {
    Masculine: ['-μένος', '-μένου', '-μένῳ', '-μένον', '-μένοι', '-μένων', '-μένοις', '-μένους'],
    Feminine: ['-μένη', '-μένης', '-μένῃ', '-μένην', '-μέναι', '-μένων', '-μέναις', '-μένας'],
    Neuter: ['-μένον', '-μένου', '-μένῳ', '-μένον', '-μένα', '-μένων', '-μένοις', '-μένα'],
  }, forms: participleForms(
    'λελυμένος|λελυμένου|λελυμένῳ|λελυμένον|λελυμένοι|λελυμένων|λελυμένοις|λελυμένους',
    'λελυμένη|λελυμένης|λελυμένῃ|λελυμένην|λελυμέναι|λελυμένων|λελυμέναις|λελυμένας',
    'λελυμένον|λελυμένου|λελυμένῳ|λελυμένον|λελυμένα|λελυμένων|λελυμένοις|λελυμένα',
  ) },
];

const participleQuestions: ParticipleQuestion[] = participleParadigms.flatMap((paradigm) =>
  (Object.entries(paradigm.endings) as [ParticipleGender, string[]][]).flatMap(([gender, endings]) => {
    const fullForms = paradigm.forms[gender];
    const uniqueForms = [...new Set(fullForms)];
    return endings.map((_ending, index) => {
      const answer = fullForms[index];
      const ending = endings[index];
      const formDistractors = shuffle(uniqueForms.filter((form) => form !== answer)).slice(0, 3);
      const uniqueEndings = [...new Set(endings)];
      const endingDistractors = shuffle(uniqueEndings.filter((form) => form !== ending)).slice(0, 3);
      return {
        tense: paradigm.tense,
        voice: paradigm.voice,
        grammaticalCase: participleCases[index][0],
        number: participleCases[index][1],
        gender,
        referenceForms: paradigm.referenceForms,
        answer,
        ending,
        options: shuffle([answer, ...formDistractors]),
        endingOptions: shuffle([ending, ...endingDistractors]),
      };
    });
  }),
);

type EimiQuestion = {
  tense: string;
  person: string;
  number: 'Singular' | 'Plural';
  voice: string;
  answer: string;
  options: string[];
};

const persons = ['First', 'Second', 'Third', 'First', 'Second', 'Third'];
const eimiParadigms = [
  { tense: 'Present', voice: 'Active', forms: ['εἰμί', 'εἶ', 'ἐστίν', 'ἐσμέν', 'ἐστέ', 'εἰσίν'] },
  { tense: 'Imperfect', voice: 'Active', forms: ['ἤμην', 'ἦς', 'ἦν', 'ἦμεν', 'ἦτε', 'ἦσαν'] },
  { tense: 'Future', voice: 'Middle', forms: ['ἔσομαι', 'ἔσῃ', 'ἔσται', 'ἐσόμεθα', 'ἔσεσθε', 'ἔσονται'] },
];
const eimiTenseNames = eimiParadigms.map(({ tense }) => tense);
const eimiQuestions: EimiQuestion[] = eimiParadigms.flatMap(({ tense, voice, forms }) => forms.map((answer, index) => ({
  tense,
  voice,
  person: persons[index],
  number: index < 3 ? 'Singular' : 'Plural',
  answer,
  options: forms,
})));

const levelOnePatternIds = ['First-Feminine', 'Second-Masculine', 'Second-Neuter'];
const levelTwoPatternIds = ['First', 'Second', 'Third'];
const patternLabels: Record<string, string> = {
  First: 'First declension',
  Second: 'Second declension',
  Third: 'Third declension',
  'First-Feminine': 'First declension · feminine',
  'First-Masculine': 'First declension · masculine',
  'Second-Feminine': 'Second declension · feminine',
  'Second-Masculine': 'Second declension · masculine',
  'Second-Neuter': 'Second declension · neuter',
  'Third-Feminine': 'Third declension · feminine',
  'Third-Masculine': 'Third declension · masculine',
  'Third-Neuter': 'Third declension · neuter',
};

function questionPattern(question: { declension: string; gender: string }, level: Level) {
  return level === 1 ? `${question.declension}-${question.gender}` : question.declension;
}

function voiceLabel(voice: string) {
  return voice === 'Middle/passive' ? 'M/P' : voice;
}

type VerbQuestion = {
  tense: string;
  person: string;
  number: 'Singular' | 'Plural';
  voice: VerbVoice;
  answer: string;
  options: string[];
  ending: string;
  endingOptions: string[];
};

const tenseNames = ['Present', 'Imperfect', 'Future', 'Aorist', 'Perfect', 'Pluperfect'];
const verbEndingPatterns: Record<string, string[]> = {
  'Present:Active': ['-ω', '-εις', '-ει', '-ομεν', '-ετε', '-ουσι(ν)'],
  'Present:Middle/passive': ['-ομαι', '-ῃ', '-εται', '-όμεθα', '-εσθε', '-ονται'],
  'Imperfect:Active': ['-ον', '-ες', '-ε', '-ομεν', '-ετε', '-ον'],
  'Imperfect:Middle/passive': ['-όμην', '-ου', '-ετο', '-όμεθα', '-εσθε', '-οντο'],
  'Future:Active': ['-ω', '-εις', '-ει', '-ομεν', '-ετε', '-ουσι(ν)'],
  'Future:Middle': ['-ομαι', '-ῃ', '-εται', '-όμεθα', '-εσθε', '-ονται'],
  'Future:Passive': ['-ομαι', '-ῃ', '-εται', '-όμεθα', '-εσθε', '-ονται'],
  'Aorist:Active': ['-σα', '-σας', '-σε', '-σαμεν', '-σατε', '-σαν'],
  'Aorist:Middle': ['-σάμην', '-σω', '-σατο', '-σάμεθα', '-σασθε', '-σαντο'],
  'Aorist:Passive': ['-ν', '-ς', '—', '-μεν', '-τε', '-σαν'],
  'Perfect:Active': ['-κα', '-κας', '-κε', '-καμεν', '-κατε', '-κασι(ν)'],
  'Perfect:Middle/passive': ['-μαι', '-σαι', '-ται', '-μεθα', '-σθε', '-νται'],
  'Pluperfect:Active': ['-κειν', '-κεις', '-κει', '-κειμεν', '-κειτε', '-κεισαν'],
  'Pluperfect:Middle/passive': ['-μην', '-σο', '-το', '-μεθα', '-σθε', '-ντο'],
};

function makeVerbQuestions(tense: string, voice: VerbVoice, forms: string[]): VerbQuestion[] {
  const options = forms.filter((form, index) => forms.indexOf(form) === index);
  const endings = verbEndingPatterns[`${tense}:${voice}`];
  return forms.map((answer, index) => ({
    tense,
    person: persons[index],
    number: index < 3 ? 'Singular' : 'Plural',
    voice,
    answer,
    options,
    ending: endings[index],
    endingOptions: [...new Set(endings)],
  }));
}

const verbQuestions: VerbQuestion[] = [
  ...makeVerbQuestions('Present', 'Active', ['λύω', 'λύεις', 'λύει', 'λύομεν', 'λύετε', 'λύουσιν']),
  ...makeVerbQuestions('Present', 'Middle/passive', ['λύομαι', 'λύῃ', 'λύεται', 'λυόμεθα', 'λύεσθε', 'λύονται']),
  ...makeVerbQuestions('Imperfect', 'Active', ['ἔλυον', 'ἔλυες', 'ἔλυε', 'ἐλύομεν', 'ἐλύετε', 'ἔλυον']),
  ...makeVerbQuestions('Imperfect', 'Middle/passive', ['ἐλυόμην', 'ἐλύου', 'ἐλύετο', 'ἐλυόμεθα', 'ἐλύεσθε', 'ἐλύοντο']),
  ...makeVerbQuestions('Future', 'Active', ['λύσω', 'λύσεις', 'λύσει', 'λύσομεν', 'λύσετε', 'λύσουσιν']),
  ...makeVerbQuestions('Future', 'Middle', ['λύσομαι', 'λύσῃ', 'λύσεται', 'λυσόμεθα', 'λύσεσθε', 'λύσονται']),
  ...makeVerbQuestions('Future', 'Passive', ['λυθήσομαι', 'λυθήσῃ', 'λυθήσεται', 'λυθησόμεθα', 'λυθήσεσθε', 'λυθήσονται']),
  ...makeVerbQuestions('Aorist', 'Active', ['ἔλυσα', 'ἔλυσας', 'ἔλυσε', 'ἐλύσαμεν', 'ἐλύσατε', 'ἔλυσαν']),
  ...makeVerbQuestions('Aorist', 'Middle', ['ἐλυσάμην', 'ἐλύσω', 'ἐλύσατο', 'ἐλυσάμεθα', 'ἐλύσασθε', 'ἐλύσαντο']),
  ...makeVerbQuestions('Aorist', 'Passive', ['ἐλύθην', 'ἐλύθης', 'ἐλύθη', 'ἐλύθημεν', 'ἐλύθητε', 'ἐλύθησαν']),
  ...makeVerbQuestions('Perfect', 'Active', ['λέλυκα', 'λέλυκας', 'λέλυκε', 'λελύκαμεν', 'λελύκατε', 'λελύκασιν']),
  ...makeVerbQuestions('Perfect', 'Middle/passive', ['λέλυμαι', 'λέλυσαι', 'λέλυται', 'λελύμεθα', 'λέλυσθε', 'λέλυνται']),
  ...makeVerbQuestions('Pluperfect', 'Active', ['ἐλελύκειν', 'ἐλελύκεις', 'ἐλελύκει', 'ἐλελύκειμεν', 'ἐλελύκειτε', 'ἐλελύκεισαν']),
  ...makeVerbQuestions('Pluperfect', 'Middle/passive', ['ἐλελύμην', 'ἐλέλυσο', 'ἐλέλυτο', 'ἐλελύμεθα', 'ἐλέλυσθε', 'ἐλέλυντο']),
];

type LevelTwoVerb = 'λύω' | 'λαμβάνω';
const levelTwoVerbOptions: LevelTwoVerb[] = ['λύω', 'λαμβάνω'];
const lambanoVerbForms: Record<string, string[]> = {
  'Present:Active': ['λαμβάνω', 'λαμβάνεις', 'λαμβάνει', 'λαμβάνομεν', 'λαμβάνετε', 'λαμβάνουσιν'],
  'Present:Middle/passive': ['λαμβάνομαι', 'λαμβάνῃ', 'λαμβάνεται', 'λαμβανόμεθα', 'λαμβάνεσθε', 'λαμβάνονται'],
  'Imperfect:Active': ['ἐλάμβανον', 'ἐλάμβανες', 'ἐλάμβανε', 'ἐλαμβάνομεν', 'ἐλαμβάνετε', 'ἐλάμβανον'],
  'Imperfect:Middle/passive': ['ἐλαμβανόμην', 'ἐλαμβάνου', 'ἐλαμβάνετο', 'ἐλαμβανόμεθα', 'ἐλαμβάνεσθε', 'ἐλαμβάνοντο'],
  'Future:Middle': ['λήψομαι', 'λήψῃ', 'λήψεται', 'ληψόμεθα', 'λήψεσθε', 'λήψονται'],
  'Future:Passive': ['ληφθήσομαι', 'ληφθήσῃ', 'ληφθήσεται', 'ληφθησόμεθα', 'ληφθήσεσθε', 'ληφθήσονται'],
  'Aorist:Active': ['ἔλαβον', 'ἔλαβες', 'ἔλαβε', 'ἐλάβομεν', 'ἐλάβετε', 'ἔλαβον'],
  'Aorist:Middle': ['ἐλαβόμην', 'ἐλάβου', 'ἐλάβετο', 'ἐλαβόμεθα', 'ἐλάβεσθε', 'ἐλάβοντο'],
  'Aorist:Passive': ['ἐλήφθην', 'ἐλήφθης', 'ἐλήφθη', 'ἐλήφθημεν', 'ἐλήφθητε', 'ἐλήφθησαν'],
  'Perfect:Active': ['εἴληφα', 'εἴληφας', 'εἴληφε', 'εἰλήφαμεν', 'εἰλήφατε', 'εἰλήφασιν'],
};
const lambanoVerbQuestions: VerbQuestion[] = verbQuestions.flatMap((question) => {
  const forms = lambanoVerbForms[`${question.tense}:${question.voice}`];
  if (!forms) return [];
  const personIndex = persons.findIndex((person, index) => person === question.person && (index < 3 ? 'Singular' : 'Plural') === question.number);
  return [{ ...question, answer: forms[personIndex], options: [...new Set(forms)] }];
});
const lambanoTenseNames = [...new Set(lambanoVerbQuestions.map(({ tense }) => tense))];

function verbReferenceSegments(question: VerbQuestion, verb: LevelTwoVerb) {
  const index = persons.findIndex((person, personIndex) => person === question.person && (personIndex < 3 ? 'Singular' : 'Plural') === question.number);
  if (verb === 'λαμβάνω' && question.tense === 'Aorist' && question.voice === 'Active') {
    return { connection: ['ο', 'ε', 'ε', 'ο', 'ε', 'ο'][index], ending: ['ν', 'ς', '', 'μεν', 'τε', 'ν'][index] };
  }
  if (verb === 'λαμβάνω' && question.tense === 'Aorist' && question.voice === 'Middle') {
    return { connection: ['ο', 'ο', 'ε', 'ο', 'ε', 'ο'][index], ending: ['μην', 'υ', 'το', 'μεθα', 'σθε', 'ντο'][index] };
  }
  if (question.tense === 'Present' || question.tense === 'Imperfect' || question.tense === 'Future') {
    if (question.tense !== 'Imperfect' && question.voice === 'Active') {
      return { connection: ['', 'ε', 'ε', 'ο', 'ε', 'ο'][index], ending: ['ω', 'ις', 'ι', 'μεν', 'τε', 'υσιν'][index] };
    }
    if (question.tense !== 'Imperfect') {
      return { connection: ['ο', '', 'ε', 'ο', 'ε', 'ο'][index], ending: ['μαι', 'ῃ', 'ται', 'μεθα', 'σθε', 'νται'][index] };
    }
    if (question.voice === 'Active') {
      return { connection: ['ο', 'ε', 'ε', 'ο', 'ε', 'ο'][index], ending: ['ν', 'ς', '', 'μεν', 'τε', 'ν'][index] };
    }
    return { connection: ['ο', 'ο', 'ε', 'ο', 'ε', 'ο'][index], ending: ['μην', 'υ', 'το', 'μεθα', 'σθε', 'ντο'][index] };
  }
  if (verb === 'λαμβάνω' && question.tense === 'Perfect' && question.voice === 'Active') {
    return { connection: '', ending: ['α', 'ας', 'ε', 'αμεν', 'ατε', 'ασιν'][index] };
  }
  return { connection: '', ending: question.ending };
}

const lambanoParticipleForms: Record<string, Record<ParticipleGender, string[]>> = {
  'Present:Active': {
    Masculine: ['λαμβάνων', 'λαμβάνοντος', 'λαμβάνοντι', 'λαμβάνοντα', 'λαμβάνοντες', 'λαμβανόντων', 'λαμβάνουσιν', 'λαμβάνοντας'],
    Feminine: ['λαμβάνουσα', 'λαμβανούσης', 'λαμβανούσῃ', 'λαμβάνουσαν', 'λαμβάνουσαι', 'λαμβανουσῶν', 'λαμβανούσαις', 'λαμβανούσας'],
    Neuter: ['λαμβάνον', 'λαμβάνοντος', 'λαμβάνοντι', 'λαμβάνον', 'λαμβάνοντα', 'λαμβανόντων', 'λαμβάνουσιν', 'λαμβάνοντα'],
  },
  'Present:Middle/passive': {
    Masculine: ['λαμβανόμενος', 'λαμβανομένου', 'λαμβανομένῳ', 'λαμβανόμενον', 'λαμβανόμενοι', 'λαμβανομένων', 'λαμβανομένοις', 'λαμβανομένους'],
    Feminine: ['λαμβανομένη', 'λαμβανομένης', 'λαμβανομένῃ', 'λαμβανομένην', 'λαμβανόμεναι', 'λαμβανομένων', 'λαμβανομέναις', 'λαμβανομένας'],
    Neuter: ['λαμβανόμενον', 'λαμβανομένου', 'λαμβανομένῳ', 'λαμβανόμενον', 'λαμβανόμενα', 'λαμβανομένων', 'λαμβανομένοις', 'λαμβανόμενα'],
  },
  'Aorist:Active': {
    Masculine: ['λαβών', 'λαβόντος', 'λαβόντι', 'λαβόντα', 'λαβόντες', 'λαβόντων', 'λαβοῦσιν', 'λαβόντας'],
    Feminine: ['λαβοῦσα', 'λαβούσης', 'λαβούσῃ', 'λαβοῦσαν', 'λαβοῦσαι', 'λαβουσῶν', 'λαβούσαις', 'λαβούσας'],
    Neuter: ['λαβόν', 'λαβόντος', 'λαβόντι', 'λαβόν', 'λαβόντα', 'λαβόντων', 'λαβοῦσιν', 'λαβόντα'],
  },
  'Aorist:Middle': {
    Masculine: ['λαβόμενος', 'λαβομένου', 'λαβομένῳ', 'λαβόμενον', 'λαβόμενοι', 'λαβομένων', 'λαβομένοις', 'λαβομένους'],
    Feminine: ['λαβομένη', 'λαβομένης', 'λαβομένῃ', 'λαβομένην', 'λαβόμεναι', 'λαβομένων', 'λαβομέναις', 'λαβομένας'],
    Neuter: ['λαβόμενον', 'λαβομένου', 'λαβομένῳ', 'λαβόμενον', 'λαβόμενα', 'λαβομένων', 'λαβομένοις', 'λαβόμενα'],
  },
  'Aorist:Passive': {
    Masculine: ['ληφθείς', 'ληφθέντος', 'ληφθέντι', 'ληφθέντα', 'ληφθέντες', 'ληφθέντων', 'ληφθεῖσιν', 'ληφθέντας'],
    Feminine: ['ληφθεῖσα', 'ληφθείσης', 'ληφθείσῃ', 'ληφθεῖσαν', 'ληφθεῖσαι', 'ληφθεισῶν', 'ληφθείσαις', 'ληφθείσας'],
    Neuter: ['ληφθέν', 'ληφθέντος', 'ληφθέντι', 'ληφθέν', 'ληφθέντα', 'ληφθέντων', 'ληφθεῖσιν', 'ληφθέντα'],
  },
};
const lambanoParticipleSecondAoristEndings = {
  Active: participleParadigms.find((paradigm) => paradigm.tense === 'Present' && paradigm.voice === 'Active')!.endings,
  Middle: participleParadigms.find((paradigm) => paradigm.tense === 'Present' && paradigm.voice === 'Middle/passive')!.endings,
};
const lambanoParticipleQuestions: ParticipleQuestion[] = participleQuestions.flatMap((question) => {
  const forms = lambanoParticipleForms[`${question.tense}:${question.voice}`]?.[question.gender];
  if (!forms) return [];
  const caseIndex = participleCases.findIndex(([grammaticalCase, number]) => grammaticalCase === question.grammaticalCase && number === question.number);
  const options = [...new Set(forms)];
  const secondAoristEndings = question.voice === 'Active' ? lambanoParticipleSecondAoristEndings.Active : lambanoParticipleSecondAoristEndings.Middle;
  return [{
    ...question,
    referenceForms: question.tense === 'Aorist' ? 'λαβών · λαβοῦσα · λαβόν' : 'λαμβάνων · λαμβάνουσα · λαμβάνον',
    answer: forms[caseIndex],
    options,
    ending: question.tense === 'Aorist' && question.voice !== 'Passive' ? secondAoristEndings[question.gender][caseIndex] : question.ending,
  }];
});
const lambanoParticipleTenseNames = ['Present', 'Aorist'];

function ParticiplePractice({ onBack, level }: { onBack: () => void; level: Level }) {
  const [selectedVerb, setSelectedVerb] = useState<LevelTwoVerb>('λύω');
  const [verbExpanded, setVerbExpanded] = useState(false);
  const [useFullPool, setUseFullPool] = useState(false);
  const [selectedTenses, setSelectedTenses] = useState<string[]>(['Present']);
  const [tensesExpanded, setTensesExpanded] = useState(false);
  const questionsForVerb = selectedVerb === 'λύω' ? participleQuestions : lambanoParticipleQuestions;
  const availableTenseNames = selectedVerb === 'λύω' ? participleTenseNames : lambanoParticipleTenseNames;
  const [questionOrder, setQuestionOrder] = useState<ParticipleQuestion[]>(() => shuffledPracticeSet(participleQuestions.filter((question) => selectedTenses.includes(question.tense)), useFullPool));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const question = questionOrder[questionIndex];
  const expectedAnswer = question ? (level === 1 ? question.ending : question.answer) : null;
  const answerOptions = question ? (level === 1 ? question.endingOptions : question.options) : [];
  const questionTenseLabel = question?.tense === 'Aorist' && selectedVerb === 'λαμβάνω' ? 'Aorist (2nd)' : question?.tense;
  const isCorrect = expectedAnswer !== null && selectedAnswer === expectedAnswer;

  useEffect(() => {
    if (!isCorrect) return;
    const timeout = setTimeout(() => {
      if (questionIndex === questionOrder.length - 1) setQuestionOrder(shuffledPracticeSet(questionsForVerb.filter((item) => selectedTenses.includes(item.tense)), useFullPool));
      setQuestionIndex((index) => (index + 1) % questionOrder.length);
      setSelectedAnswer(null);
    }, 850);
    return () => clearTimeout(timeout);
  }, [isCorrect, questionIndex, questionOrder, level, questionsForVerb, selectedTenses, useFullPool]);

  function chooseAnswer(answer: string) {
    if (selectedAnswer !== null || !question) return;
    setSelectedAnswer(answer);
    if (answer === expectedAnswer) setCorrectCount((count) => count + 1);
  }

  function toggleTense(tense: string) {
    const nextTenses = selectedTenses.includes(tense)
      ? selectedTenses.filter((selected) => selected !== tense)
      : [...selectedTenses, tense];
    setSelectedTenses(nextTenses);
    setQuestionOrder(shuffledPracticeSet(questionsForVerb.filter((item) => nextTenses.includes(item.tense)), useFullPool));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
  }

  function chooseVerb(verb: LevelTwoVerb) {
    setSelectedVerb(verb);
    const tenses = verb === 'λύω' ? selectedTenses : selectedTenses.filter((tense) => lambanoParticipleTenseNames.includes(tense));
    const nextTenses = tenses.length ? tenses : ['Present'];
    setSelectedTenses(nextTenses);
    setQuestionOrder(shuffledPracticeSet((verb === 'λύω' ? participleQuestions : lambanoParticipleQuestions).filter((item) => nextTenses.includes(item.tense)), useFullPool));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
  }

  function toggleAnswerPool() {
    const nextUseFullPool = !useFullPool;
    setUseFullPool(nextUseFullPool);
    setQuestionOrder(shuffledPracticeSet(questionsForVerb.filter((item) => selectedTenses.includes(item.tense)), nextUseFullPool));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
  }

  return <>
    <View style={styles.practiceToolbar}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}><Text style={styles.backButtonText}>← All levels</Text></Pressable>
      <View style={styles.toolbarDropdown}>
        {level === 2 && <View style={[styles.patternSettings, styles.toolbarPatternSettings]}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: verbExpanded }} onPress={() => setVerbExpanded((expanded) => !expanded)} style={styles.patternSettingsHeader}>
            <Text style={styles.patternSettingsTitle}>Verb</Text>
            <Text style={styles.patternSettingsSummary}>{selectedVerb} {verbExpanded ? '⌃' : '⌄'}</Text>
          </Pressable>
          {verbExpanded && <View style={styles.patternOptions}>{levelTwoVerbOptions.map((verb) => <Pressable key={verb} accessibilityRole="radio" accessibilityState={{ selected: selectedVerb === verb }} onPress={() => chooseVerb(verb)} style={styles.patternOption}>
            <Text style={[styles.patternCheck, selectedVerb === verb && styles.patternCheckSelected]}>{selectedVerb === verb ? '✓' : ''}</Text>
            <Text style={[styles.patternOptionText, selectedVerb === verb && styles.patternOptionTextSelected]}>{verb}</Text>
          </Pressable>)}</View>}
        </View>}
        {level === 2 && <View style={[styles.patternSettings, styles.toolbarPatternSettings]}>
          <Pressable accessibilityRole="switch" accessibilityState={{ checked: useFullPool }} onPress={toggleAnswerPool} style={styles.patternSettingsHeader}>
            <Text style={styles.patternSettingsTitle}>Full answer pool</Text>
            <Text style={styles.patternSettingsSummary}>{useFullPool ? 'On' : 'Off'}</Text>
          </Pressable>
        </View>}
        <View style={[styles.patternSettings, styles.toolbarPatternSettings]}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: tensesExpanded }} onPress={() => setTensesExpanded((expanded) => !expanded)} style={styles.patternSettingsHeader}>
            <Text style={styles.patternSettingsTitle}>Tenses</Text>
            <Text style={styles.patternSettingsSummary}>{selectedTenses.length} of {availableTenseNames.length} selected {tensesExpanded ? '⌃' : '⌄'}</Text>
          </Pressable>
          {tensesExpanded && <View style={styles.patternOptions}>
            {availableTenseNames.map((tense) => {
              const selected = selectedTenses.includes(tense);
              return <Pressable key={tense} accessibilityRole="checkbox" accessibilityState={{ checked: selected }} onPress={() => toggleTense(tense)} style={styles.patternOption}>
                <Text style={[styles.patternCheck, selected && styles.patternCheckSelected]}>{selected ? '✓' : ''}</Text>
                <Text style={[styles.patternOptionText, selected && styles.patternOptionTextSelected]}>{tense}</Text>
              </Pressable>;
            })}
          </View>}
        </View>
      </View>
    </View>
    {question ? <>
    <View style={styles.progressCard}>
      <View style={styles.progressHeading}><View><Text style={styles.cardKicker}>QUESTION {questionIndex + 1} OF {questionOrder.length}</Text><Text style={styles.progressTitle}>{level === 1 ? 'Participle endings' : `${questionTenseLabel} participle forms`}</Text></View><Text style={styles.progressCount}>{correctCount} ✓</Text></View>
      <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${((questionIndex + 1) / questionOrder.length) * 100}%` }]} /></View>
      <Text style={styles.progressHint}>{level === 1 ? 'Ending patterns · selected tenses and voices' : useFullPool ? `${selectedVerb} · distractors from all selected forms` : `${selectedVerb} · selected tenses and voices`}</Text>
    </View>
    <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>{level === 1 ? 'Choose the participle ending' : `Choose the matching form of ${selectedVerb}`}</Text></View>
    <View style={styles.promptCard}>
      <View style={styles.detailsRow}>
        <View style={styles.detail}><Text style={styles.detailLabel}>CASE</Text><Text style={styles.detailValue}>{question.grammaticalCase}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>NUMBER</Text><Text style={styles.detailValue}>{question.number}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>GENDER</Text><Text style={styles.detailValue}>{question.gender}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>VOICE</Text><Text style={styles.detailValue}>{voiceLabel(question.voice)}</Text></View>
      </View>
    </View>
    <View style={styles.options}>
      {answerOptions.map((option) => {
        const answered = selectedAnswer !== null;
        const correctOption = answered && option === expectedAnswer;
        const wrongOption = answered && option === selectedAnswer && !correctOption;
        return <Pressable key={option} accessibilityRole="button" accessibilityState={{ disabled: answered }} onPress={() => chooseAnswer(option)} style={({ pressed }) => [styles.option, correctOption && styles.optionCorrect, wrongOption && styles.optionWrong, pressed && !answered && styles.pressed]}><Text style={[styles.optionText, (correctOption || wrongOption) && styles.optionTextSelected]}>{option}</Text></Pressable>;
      })}
    </View>
    {selectedAnswer !== null && <View style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}><Text style={[styles.feedbackTitle, isCorrect ? styles.feedbackCorrectText : styles.feedbackWrongText]}>{isCorrect ? 'Correct' : `Not quite · the ${level === 1 ? 'ending' : 'form'} is ${expectedAnswer}`}</Text><Text style={styles.feedbackHint}>{isCorrect ? 'Keep going—these forms are taking shape.' : 'Notice the gender, case, number, and voice, then continue.'}</Text></View>}
    <Pressable accessibilityRole="button" onPress={() => { if (selectedAnswer === null) return; if (questionIndex === questionOrder.length - 1) setQuestionOrder(shuffledPracticeQuestions(questionOrder)); setQuestionIndex((index) => (index + 1) % questionOrder.length); setSelectedAnswer(null); }} disabled={selectedAnswer === null} style={({ pressed }) => [styles.nextButton, selectedAnswer === null && styles.nextButtonDisabled, pressed && selectedAnswer !== null && styles.pressed]}><Text style={styles.nextButtonText}>Next question <Text style={styles.nextArrow}>→</Text></Text></Pressable>
    </> : <View style={styles.emptyPatterns}><Text style={styles.sectionTitle}>No tenses selected</Text><Text style={styles.feedbackHint}>Select at least one tense above to practice participle endings.</Text></View>}
  </>;
}

function VerbPractice({ onBack, level }: { onBack: () => void; level: Level }) {
  const [selectedVerb, setSelectedVerb] = useState<LevelTwoVerb>('λύω');
  const [verbExpanded, setVerbExpanded] = useState(false);
  const [useFullPool, setUseFullPool] = useState(false);
  const [selectedTenses, setSelectedTenses] = useState<string[]>(['Present']);
  const [tensesExpanded, setTensesExpanded] = useState(false);
  const [questionOrder, setQuestionOrder] = useState<VerbQuestion[]>(() => shuffledPracticeSet(verbQuestions.filter((question) => selectedTenses.includes(question.tense)), useFullPool));
  const questionsForVerb = selectedVerb === 'λύω' ? verbQuestions : lambanoVerbQuestions;
  const availableTenseNames = selectedVerb === 'λύω' ? tenseNames : lambanoTenseNames;
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const question = questionOrder[questionIndex];
  const expectedAnswer = question ? (level === 1 ? question.ending : question.answer) : null;
  const answerOptions = question ? (level === 1 ? question.endingOptions : question.options) : [];
  const questionTenseLabel = question?.tense === 'Aorist' && selectedVerb === 'λαμβάνω' ? 'Aorist (2nd)' : question?.tense;
  const isCorrect = expectedAnswer !== null && selectedAnswer === expectedAnswer;

  useEffect(() => {
    if (!isCorrect) return;
    const timeout = setTimeout(() => {
      if (questionIndex === questionOrder.length - 1) setQuestionOrder(shuffledPracticeSet(questionsForVerb.filter((item) => selectedTenses.includes(item.tense)), useFullPool));
      setQuestionIndex((index) => (index + 1) % questionOrder.length);
      setSelectedAnswer(null);
    }, 850);
    return () => clearTimeout(timeout);
  }, [isCorrect, questionIndex, questionOrder, level, questionsForVerb, selectedTenses, useFullPool]);

  function chooseAnswer(answer: string) {
    if (selectedAnswer !== null || !question) return;
    setSelectedAnswer(answer);
    if (answer === expectedAnswer) setCorrectCount((count) => count + 1);
  }

  function toggleTense(tense: string) {
    const nextTenses = selectedTenses.includes(tense)
      ? selectedTenses.filter((selected) => selected !== tense)
      : [...selectedTenses, tense];
    setSelectedTenses(nextTenses);
    setQuestionOrder(shuffledPracticeSet(questionsForVerb.filter((item) => nextTenses.includes(item.tense)), useFullPool));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
  }

  function chooseVerb(verb: LevelTwoVerb) {
    setSelectedVerb(verb);
    const tenses = verb === 'λύω' ? selectedTenses : selectedTenses.filter((tense) => lambanoTenseNames.includes(tense));
    const nextTenses = tenses.length ? tenses : ['Present'];
    setSelectedTenses(nextTenses);
    setQuestionOrder(shuffledPracticeSet((verb === 'λύω' ? verbQuestions : lambanoVerbQuestions).filter((item) => nextTenses.includes(item.tense)), useFullPool));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
  }

  function toggleAnswerPool() {
    const nextUseFullPool = !useFullPool;
    setUseFullPool(nextUseFullPool);
    setQuestionOrder(shuffledPracticeSet(questionsForVerb.filter((item) => selectedTenses.includes(item.tense)), nextUseFullPool));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
  }

  return <>
    <View style={styles.practiceToolbar}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}><Text style={styles.backButtonText}>← All levels</Text></Pressable>
      <View style={styles.toolbarDropdown}>
      {level === 2 && <View style={[styles.patternSettings, styles.toolbarPatternSettings]}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: verbExpanded }} onPress={() => setVerbExpanded((expanded) => !expanded)} style={styles.patternSettingsHeader}>
        <Text style={styles.patternSettingsTitle}>Verb</Text>
        <Text style={styles.patternSettingsSummary}>{selectedVerb} {verbExpanded ? '⌃' : '⌄'}</Text>
      </Pressable>
      {verbExpanded && <View style={styles.patternOptions}>{levelTwoVerbOptions.map((verb) => <Pressable key={verb} accessibilityRole="radio" accessibilityState={{ selected: selectedVerb === verb }} onPress={() => chooseVerb(verb)} style={styles.patternOption}>
        <Text style={[styles.patternCheck, selectedVerb === verb && styles.patternCheckSelected]}>{selectedVerb === verb ? '✓' : ''}</Text>
        <Text style={[styles.patternOptionText, selectedVerb === verb && styles.patternOptionTextSelected]}>{verb}</Text>
      </Pressable>)}</View>}
      </View>}
      {level === 2 && <View style={[styles.patternSettings, styles.toolbarPatternSettings]}>
        <Pressable accessibilityRole="switch" accessibilityState={{ checked: useFullPool }} onPress={toggleAnswerPool} style={styles.patternSettingsHeader}>
          <Text style={styles.patternSettingsTitle}>Full answer pool</Text>
          <Text style={styles.patternSettingsSummary}>{useFullPool ? 'On' : 'Off'}</Text>
        </Pressable>
      </View>}
      <View style={[styles.patternSettings, styles.toolbarPatternSettings]}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: tensesExpanded }} onPress={() => setTensesExpanded((expanded) => !expanded)} style={styles.patternSettingsHeader}>
        <Text style={styles.patternSettingsTitle}>Tenses</Text>
        <Text style={styles.patternSettingsSummary}>{selectedTenses.length} of {availableTenseNames.length} selected {tensesExpanded ? '⌃' : '⌄'}</Text>
      </Pressable>
      {tensesExpanded && <View style={styles.patternOptions}>
        {availableTenseNames.map((tense) => {
          const selected = selectedTenses.includes(tense);
          return <Pressable key={tense} accessibilityRole="checkbox" accessibilityState={{ checked: selected }} onPress={() => toggleTense(tense)} style={styles.patternOption}>
            <Text style={[styles.patternCheck, selected && styles.patternCheckSelected]}>{selected ? '✓' : ''}</Text>
            <Text style={[styles.patternOptionText, selected && styles.patternOptionTextSelected]}>{tense}</Text>
          </Pressable>;
        })}
      </View>}
      </View>
      </View>
    </View>
    {question ? <>
    <View style={styles.progressCard}>
      <View style={styles.progressHeading}><View><Text style={styles.cardKicker}>QUESTION {questionIndex + 1} OF {questionOrder.length}</Text><Text style={styles.progressTitle}>{level === 1 ? 'Verb endings' : `${questionTenseLabel} tense · ${selectedVerb}`}</Text></View><Text style={styles.progressCount}>{correctCount} ✓</Text></View>
      <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${((questionIndex + 1) / questionOrder.length) * 100}%` }]} /></View>
      <Text style={styles.progressHint}>{level === 1 ? 'Select the ending without the verb stem' : useFullPool ? `Indicative · distractors from all selected forms of ${selectedVerb}` : `Indicative · full forms of ${selectedVerb}`}</Text>
    </View>
    <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>{level === 1 ? 'Choose the requested ending' : 'Choose the requested verb form'}</Text></View>
    <View style={styles.promptCard}>
      <View style={styles.detailsRow}>
        <View style={styles.detail}><Text style={styles.detailLabel}>PERSON</Text><Text style={styles.detailValue}>{question.person}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>NUMBER</Text><Text style={styles.detailValue}>{question.number}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>TENSE</Text><Text style={styles.detailValue}>{questionTenseLabel}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>VOICE</Text><Text style={styles.detailValue}>{voiceLabel(question.voice)}</Text></View>
      </View>
    </View>
    <View style={styles.options}>
      {answerOptions.map((option) => {
        const answered = selectedAnswer !== null;
        const correctOption = answered && option === expectedAnswer;
        const wrongOption = answered && option === selectedAnswer && !correctOption;
        return <Pressable key={option} accessibilityRole="button" accessibilityState={{ disabled: answered }} onPress={() => chooseAnswer(option)} style={({ pressed }) => [styles.option, correctOption && styles.optionCorrect, wrongOption && styles.optionWrong, pressed && !answered && styles.pressed]}><Text style={[styles.optionText, (correctOption || wrongOption) && styles.optionTextSelected]}>{option}</Text></Pressable>;
      })}
    </View>
    {selectedAnswer !== null && <View style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}><Text style={[styles.feedbackTitle, isCorrect ? styles.feedbackCorrectText : styles.feedbackWrongText]}>{isCorrect ? 'Correct' : `Not quite · the ${level === 1 ? 'ending' : 'form'} is ${expectedAnswer}`}</Text><Text style={styles.feedbackHint}>{isCorrect ? 'Keep going—your verb forms are taking shape.' : 'Notice the person, number, and voice, then continue.'}</Text></View>}
    <Pressable accessibilityRole="button" onPress={() => { if (selectedAnswer === null) return; if (questionIndex === questionOrder.length - 1) setQuestionOrder(shuffledPracticeQuestions(questionOrder)); setQuestionIndex((index) => (index + 1) % questionOrder.length); setSelectedAnswer(null); }} disabled={selectedAnswer === null} style={({ pressed }) => [styles.nextButton, selectedAnswer === null && styles.nextButtonDisabled, pressed && selectedAnswer !== null && styles.pressed]}><Text style={styles.nextButtonText}>Next question <Text style={styles.nextArrow}>→</Text></Text></Pressable>
    </> : <View style={styles.emptyPatterns}><Text style={styles.sectionTitle}>No tenses selected</Text><Text style={styles.feedbackHint}>Select at least one tense above to practice the available verb forms.</Text></View>}
  </>;
}

function EimiPractice({ onBack }: { onBack: () => void }) {
  const [selectedTenses, setSelectedTenses] = useState<string[]>(['Present']);
  const [tensesExpanded, setTensesExpanded] = useState(false);
  const [questionOrder, setQuestionOrder] = useState<EimiQuestion[]>(() => shuffledPracticeQuestions(eimiQuestions.filter(({ tense }) => tense === 'Present')));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const question = questionOrder[questionIndex];
  const isCorrect = question !== undefined && selectedAnswer === question.answer;

  useEffect(() => {
    if (!isCorrect) return;
    const timeout = setTimeout(() => {
      if (questionIndex === questionOrder.length - 1) setQuestionOrder(shuffledPracticeQuestions(questionOrder));
      setQuestionIndex((index) => (index + 1) % questionOrder.length);
      setSelectedAnswer(null);
    }, 850);
    return () => clearTimeout(timeout);
  }, [isCorrect, questionIndex, questionOrder]);

  function chooseAnswer(answer: string) {
    if (selectedAnswer !== null || !question) return;
    setSelectedAnswer(answer);
    if (answer === question.answer) setCorrectCount((count) => count + 1);
  }

  function toggleTense(tense: string) {
    const nextTenses = selectedTenses.includes(tense)
      ? selectedTenses.filter((selected) => selected !== tense)
      : [...selectedTenses, tense];
    setSelectedTenses(nextTenses);
    setQuestionOrder(shuffledPracticeQuestions(eimiQuestions.filter((item) => nextTenses.includes(item.tense))));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
  }

  return <>
    <View style={styles.practiceToolbar}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}><Text style={styles.backButtonText}>← All levels</Text></Pressable>
      <View style={styles.toolbarDropdown}><View style={[styles.patternSettings, styles.toolbarPatternSettings]}>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: tensesExpanded }} onPress={() => setTensesExpanded((expanded) => !expanded)} style={styles.patternSettingsHeader}>
          <Text style={styles.patternSettingsTitle}>Tenses</Text>
          <Text style={styles.patternSettingsSummary}>{selectedTenses.length} of {eimiTenseNames.length} selected {tensesExpanded ? '⌃' : '⌄'}</Text>
        </Pressable>
        {tensesExpanded && <View style={styles.patternOptions}>{eimiTenseNames.map((tense) => {
          const selected = selectedTenses.includes(tense);
          return <Pressable key={tense} accessibilityRole="checkbox" accessibilityState={{ checked: selected }} onPress={() => toggleTense(tense)} style={styles.patternOption}>
            <Text style={[styles.patternCheck, selected && styles.patternCheckSelected]}>{selected ? '✓' : ''}</Text>
            <Text style={[styles.patternOptionText, selected && styles.patternOptionTextSelected]}>{tense}</Text>
          </Pressable>;
        })}</View>}
      </View></View>
    </View>
    {question ? <>
      <View style={styles.progressCard}>
        <View style={styles.progressHeading}><View><Text style={styles.cardKicker}>QUESTION {questionIndex + 1} OF {questionOrder.length}</Text><Text style={styles.progressTitle}>{question.tense} · εἰμί</Text></View><Text style={styles.progressCount}>{correctCount} ✓</Text></View>
        <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${((questionIndex + 1) / questionOrder.length) * 100}%` }]} /></View>
        <Text style={styles.progressHint}>{question.tense} indicative · {voiceLabel(question.voice)}</Text>
      </View>
      <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>Choose the requested form of εἰμί</Text></View>
      <View style={styles.promptCard}><View style={styles.detailsRow}>
        <View style={styles.detail}><Text style={styles.detailLabel}>PERSON</Text><Text style={styles.detailValue}>{question.person}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>NUMBER</Text><Text style={styles.detailValue}>{question.number}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>TENSE</Text><Text style={styles.detailValue}>{question.tense}</Text></View>
        <View style={styles.detail}><Text style={styles.detailLabel}>VOICE</Text><Text style={styles.detailValue}>{voiceLabel(question.voice)}</Text></View>
      </View></View>
      <View style={styles.options}>{questionOrder.length > 0 && question.options.map((option) => {
        const answered = selectedAnswer !== null;
        const correctOption = answered && option === question.answer;
        const wrongOption = answered && option === selectedAnswer && !correctOption;
        return <Pressable key={option} accessibilityRole="button" accessibilityState={{ disabled: answered }} onPress={() => chooseAnswer(option)} style={({ pressed }) => [styles.option, correctOption && styles.optionCorrect, wrongOption && styles.optionWrong, pressed && !answered && styles.pressed]}><Text style={[styles.optionText, (correctOption || wrongOption) && styles.optionTextSelected]}>{option}</Text></Pressable>;
      })}</View>
      {selectedAnswer !== null && <View style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}><Text style={[styles.feedbackTitle, isCorrect ? styles.feedbackCorrectText : styles.feedbackWrongText]}>{isCorrect ? 'Correct' : `Not quite · the form is ${question.answer}`}</Text><Text style={styles.feedbackHint}>{isCorrect ? 'Keep going—these forms are taking shape.' : 'Notice the person and number, then continue.'}</Text></View>}
      <Pressable accessibilityRole="button" onPress={() => { if (selectedAnswer === null) return; if (questionIndex === questionOrder.length - 1) setQuestionOrder(shuffledPracticeQuestions(questionOrder)); setQuestionIndex((index) => (index + 1) % questionOrder.length); setSelectedAnswer(null); }} disabled={selectedAnswer === null} style={({ pressed }) => [styles.nextButton, selectedAnswer === null && styles.nextButtonDisabled, pressed && selectedAnswer !== null && styles.pressed]}><Text style={styles.nextButtonText}>Next question <Text style={styles.nextArrow}>→</Text></Text></Pressable>
    </> : <View style={styles.emptyPatterns}><Text style={styles.sectionTitle}>No tenses selected</Text><Text style={styles.feedbackHint}>Select at least one tense above to practice εἰμί forms.</Text></View>}
  </>;
}

type NounReferenceChart = {
  title: string;
  declension: string;
  gender: string;
  rows: [string, string, string][];
};

const nounReferenceEndings: Record<string, [string, string][]> = {
  'First declension|Feminine · η-stem': [['α', 'αι'], ['ας', 'ῶν'], ['ᾳ', 'αις'], ['αν', 'ας'], ['α', 'αι']],
  'First declension|Feminine · α-stem': [['α', 'αι'], ['ας', 'ῶν'], ['ᾳ', 'αις'], ['αν', 'ας'], ['α', 'αι']],
  'First declension|Masculine': [['ής', 'αί'], ['οῦ', 'ῶν'], ['ῇ', 'αῖς'], ['ήν', 'άς'], ['ά', 'αί']],
  'Second declension|Masculine': [['ος', 'οι'], ['ου', 'ων'], ['ῳ', 'οις'], ['ον', 'ους'], ['ε', 'οι']],
  'Second declension|Feminine': [['ος', 'οι'], ['ου', 'ων'], ['ῳ', 'οις'], ['ον', 'ους'], ['ε', 'οι']],
  'Second declension|Neuter': [['ον', 'α'], ['ου', 'ων'], ['ῳ', 'οις'], ['ον', 'α'], ['ον', 'α']],
  'Third declension|Masculine': [['ων', 'οντες'], ['οντος', 'οντων'], ['οντι', 'ουσιν'], ['οντα', 'οντας'], ['ον', 'οντες']],
  'Third declension|Feminine': [['ις', 'εις'], ['εως', 'εων'], ['ει', 'εσιν'], ['ιν', 'εις'], ['ι', 'εις']],
  'Third declension|Neuter': [['α', 'ατα'], ['ατος', 'ατων'], ['ατι', 'ασιν'], ['α', 'ατα'], ['α', 'ατα']],
};
const eimiReferenceEndings: Record<string, string[]> = {
  Present: ['μί', 'εἶ', 'ἐστίν', 'ἐσμέν', 'ἐστέ', 'εἰσίν'],
  Imperfect: ['μην', 'ς', 'ν', 'μεν', 'τε', 'σαν'],
  Future: ['ομαι', 'ῃ', 'ται', 'όμεθα', 'εσθε', 'ονται'],
};

const nounReferenceCharts: NounReferenceChart[] = [
  { title: 'ἡμέρα · day', declension: 'First declension', gender: 'Feminine · η-stem', rows: [
    ['Nominative', 'ἡμέρα', 'ἡμέραι'], ['Genitive', 'ἡμέρας', 'ἡμερῶν'], ['Dative', 'ἡμέρᾳ', 'ἡμέραις'], ['Accusative', 'ἡμέραν', 'ἡμέρας'], ['Vocative', 'ἡμέρα', 'ἡμέραι'],
  ] },
  { title: 'καρδία · heart', declension: 'First declension', gender: 'Feminine · α-stem', rows: [
    ['Nominative', 'καρδία', 'καρδίαι'], ['Genitive', 'καρδίας', 'καρδιῶν'], ['Dative', 'καρδίᾳ', 'καρδίαις'], ['Accusative', 'καρδίαν', 'καρδίας'], ['Vocative', 'καρδία', 'καρδίαι'],
  ] },
  { title: 'μαθητής · disciple', declension: 'First declension', gender: 'Masculine', rows: [
    ['Nominative', 'μαθητής', 'μαθηταί'], ['Genitive', 'μαθητοῦ', 'μαθητῶν'], ['Dative', 'μαθητῇ', 'μαθηταῖς'], ['Accusative', 'μαθητήν', 'μαθητάς'], ['Vocative', 'μαθητά', 'μαθηταί'],
  ] },
  { title: 'λόγος · word', declension: 'Second declension', gender: 'Masculine', rows: [
    ['Nominative', 'λόγος', 'λόγοι'], ['Genitive', 'λόγου', 'λόγων'], ['Dative', 'λόγῳ', 'λόγοις'], ['Accusative', 'λόγον', 'λόγους'], ['Vocative', 'λόγε', 'λόγοι'],
  ] },
  { title: 'ὁδός · way', declension: 'Second declension', gender: 'Feminine', rows: [
    ['Nominative', 'ὁδός', 'ὁδοί'], ['Genitive', 'ὁδοῦ', 'ὁδῶν'], ['Dative', 'ὁδῷ', 'ὁδοῖς'], ['Accusative', 'ὁδόν', 'ὁδούς'], ['Vocative', 'ὁδέ', 'ὁδοί'],
  ] },
  { title: 'δῶρον · gift', declension: 'Second declension', gender: 'Neuter', rows: [
    ['Nominative', 'δῶρον', 'δῶρα'], ['Genitive', 'δώρου', 'δώρων'], ['Dative', 'δώρῳ', 'δώροις'], ['Accusative', 'δῶρον', 'δῶρα'], ['Vocative', 'δῶρον', 'δῶρα'],
  ] },
  { title: 'ἄρχων · ruler', declension: 'Third declension', gender: 'Masculine', rows: [
    ['Nominative', 'ἄρχων', 'ἄρχοντες'], ['Genitive', 'ἄρχοντος', 'ἀρχόντων'], ['Dative', 'ἄρχοντι', 'ἄρχουσιν'], ['Accusative', 'ἄρχοντα', 'ἄρχοντας'], ['Vocative', 'ἄρχον', 'ἄρχοντες'],
  ] },
  { title: 'πόλις · city', declension: 'Third declension', gender: 'Feminine', rows: [
    ['Nominative', 'πόλις', 'πόλεις'], ['Genitive', 'πόλεως', 'πόλεων'], ['Dative', 'πόλει', 'πόλεσιν'], ['Accusative', 'πόλιν', 'πόλεις'], ['Vocative', 'πόλι', 'πόλεις'],
  ] },
  { title: 'σῶμα · body', declension: 'Third declension', gender: 'Neuter', rows: [
    ['Nominative', 'σῶμα', 'σώματα'], ['Genitive', 'σώματος', 'σωμάτων'], ['Dative', 'σώματι', 'σώμασιν'], ['Accusative', 'σῶμα', 'σώματα'], ['Vocative', 'σῶμα', 'σώματα'],
  ] },
];

function ChartTable({ headers, rows, endingAt, connectionAt, connectionRangeAt, prefixLengthAt }: { headers: string[]; rows: string[][]; endingAt?: (rowIndex: number, cellIndex: number) => string | undefined; connectionAt?: (rowIndex: number, cellIndex: number) => string | undefined; connectionRangeAt?: (rowIndex: number, cellIndex: number) => { start: number; length: number } | undefined; prefixLengthAt?: (rowIndex: number, cellIndex: number) => number }) {
  return <View>
    <View style={styles.chartHeaderRow}>{headers.map((header) => <Text key={header} style={[styles.chartHeaderCell, header === 'Case' && styles.chartCaseCell]}>{header}</Text>)}</View>
    {rows.map((row, index) => <View key={`${row[0]}-${index}`} style={styles.chartRow}>
      {row.map((cell, cellIndex) => {
        let ending = endingAt?.(index, cellIndex)?.replace(/^-/, '');
        if (ending?.includes('(ν)')) ending = ending.replace('(ν)', cell.endsWith('ν') ? 'ν' : '');
        const connection = connectionAt?.(index, cellIndex);
        const prefixLength = prefixLengthAt?.(index, cellIndex) ?? 0;
        const chars = Array.from(cell);
        const endingChars = ending ? Array.from(ending) : [];
        const connectionChars = connection ? Array.from(connection) : [];
        const normalize = (char: string) => char.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const normalizedEnding = endingChars.map(normalize);
        const actualSuffix = endingChars.length ? chars.slice(-endingChars.length) : [];
        const hasEnding = ending !== undefined && (endingChars.length === 0 || actualSuffix.map(normalize).join('') === normalizedEnding.join(''));
        const connectionRange = connectionRangeAt?.(index, cellIndex);
        if (hasEnding && connectionRange && connectionRange.start >= 0 && connectionRange.length > 0 && connectionRange.start + connectionRange.length <= actualSuffix.length) {
          const base = chars.slice(0, -endingChars.length);
          const endingBeforeConnection = actualSuffix.slice(0, connectionRange.start);
          const connectionChars = actualSuffix.slice(connectionRange.start, connectionRange.start + connectionRange.length);
          const endingAfterConnection = actualSuffix.slice(connectionRange.start + connectionRange.length);
          return <Text key={`${cell}-${cellIndex}`} style={[styles.chartCell, cellIndex === 0 && styles.chartCaseCell, cellIndex > 0 && styles.chartGreekCell]}><Text style={styles.chartAugment}>{base.slice(0, prefixLength).join('')}</Text>{base.slice(prefixLength).join('')}<Text style={styles.chartEnding}>{endingBeforeConnection.join('')}</Text><Text style={styles.chartConnection}>{connectionChars.join('')}</Text><Text style={styles.chartEnding}>{endingAfterConnection.join('')}</Text></Text>;
        }
        const beforeEnding = hasEnding && endingChars.length ? chars.slice(0, -endingChars.length) : chars;
        const actualConnection = beforeEnding.slice(-connectionChars.length);
        const hasConnection = connectionChars.length > 0 && actualConnection.map(normalize).join('') === connectionChars.map(normalize).join('');
        const base = hasConnection ? beforeEnding.slice(0, -connectionChars.length) : beforeEnding;
        return <Text key={`${cell}-${cellIndex}`} style={[styles.chartCell, cellIndex === 0 && styles.chartCaseCell, cellIndex > 0 && styles.chartGreekCell]}><Text style={styles.chartAugment}>{base.slice(0, prefixLength).join('')}</Text>{base.slice(prefixLength).join('')}{hasConnection && <Text style={styles.chartConnection}>{actualConnection.join('')}</Text>}{hasEnding && <Text style={styles.chartEnding}>{actualSuffix.join('')}</Text>}</Text>;
      })}
    </View>)}
  </View>;
}

function participleMarkerRange(question: ParticipleQuestion, verb: LevelTwoVerb) {
  const normalize = (value: string) => Array.from(value.replace(/^-/, '').replace('(ν)', 'ν')).map((char) => char.normalize('NFD').replace(/[\u0300-\u036f]/g, '')).join('');
  let ending = normalize(question.ending);
  if (question.tense === 'Aorist' && verb === 'λαμβάνω' && question.voice === 'Active') ending = normalize(participleParadigms.find((paradigm) => paradigm.tense === 'Present' && paradigm.voice === 'Active')!.endings[question.gender][participleCases.findIndex(([grammaticalCase, number]) => grammaticalCase === question.grammaticalCase && number === question.number)]);
  if (question.tense === 'Aorist' && verb === 'λαμβάνω' && question.voice === 'Middle') ending = normalize(participleParadigms.find((paradigm) => paradigm.tense === 'Present' && paradigm.voice === 'Middle/passive')!.endings[question.gender][participleCases.findIndex(([grammaticalCase, number]) => grammaticalCase === question.grammaticalCase && number === question.number)]);
  let length: number | undefined;
  if (question.tense === 'Present' && question.voice === 'Active') {
    if (ending.startsWith('ων')) length = 2;
    else if (ending.startsWith('ον')) length = ending.length === 2 ? 2 : 3;
    else if (ending.startsWith('ου')) length = 3;
  } else if (question.tense === 'Present' && question.voice === 'Middle/passive') {
    if (ending.startsWith('ομεν')) length = 4;
  } else if (question.tense === 'Future' && question.voice === 'Active') {
    if (ending.startsWith('σων')) length = 3;
    else if (ending.startsWith('σον')) length = ending.length === 3 ? 3 : 4;
    else if (ending.startsWith('σου')) length = 4;
  } else if (question.tense === 'Future' && question.voice === 'Middle') {
    if (ending.startsWith('σομεν')) length = 5;
  } else if (question.tense === 'Future' && question.voice === 'Passive') {
    if (ending.startsWith('θησομεν')) length = 7;
  } else if (question.tense === 'Aorist' && question.voice === 'Active') {
    if (ending.startsWith('ων')) length = 2;
    else if (ending.startsWith('ον')) length = ending.length === 2 ? 2 : 3;
    else if (ending.startsWith('ου')) length = 3;
    else if (ending.startsWith('σας')) length = 2;
    else if (ending.startsWith('σαν')) length = ending.length === 3 ? 3 : 4;
    else if (ending.startsWith('σασ')) length = 3;
  } else if (question.tense === 'Aorist' && question.voice === 'Middle') {
    if (ending.startsWith('ομεν')) length = 4;
    else if (ending.startsWith('αμεν')) length = 4;
  } else if (question.tense === 'Aorist' && question.voice === 'Passive') {
    if (ending.startsWith('ει')) length = ending.startsWith('εισ') ? 3 : 2;
    else if (ending.startsWith('εν')) length = ending.length === 2 ? 2 : 3;
  } else if (question.tense === 'Perfect' && question.voice === 'Active') {
    if (question.gender === 'Feminine' && ending.startsWith('κυ')) length = 2;
    else if (ending.startsWith('κω')) length = 2;
    else if (ending.startsWith('κο')) length = ending.startsWith('κοτ') ? 3 : 2;
  } else if (question.tense === 'Perfect' && question.voice === 'Middle/passive') {
    if (ending.startsWith('μεν')) length = 3;
  }
  return length === undefined ? undefined : { start: 0, length };
}

function verbPrefixHighlightLength(question: { tense: string; answer: string }, verb: LevelTwoVerb | 'εἰμί') {
  if (question.tense === 'Imperfect' || question.tense === 'Aorist') {
    return /^[ἐἔἤἦ]/u.test(question.answer) ? 1 : 0;
  }
  if (question.tense === 'Pluperfect') return question.answer.startsWith('ἐ') ? 3 : 0;
  if (question.tense === 'Perfect') {
    if (verb === 'λύω' && question.answer.startsWith('λε')) return 2;
    if (verb === 'λαμβάνω' && question.answer.startsWith('εἴ')) return 2;
  }
  return 0;
}

function participlePrefixHighlightLength(question: ParticipleQuestion) {
  return question.tense === 'Perfect' && question.answer.startsWith('λε') ? 2 : 0;
}

function ReferenceScreen() {
  const [referenceSection, setReferenceSection] = useState<'Nouns' | 'Verbs' | 'Participles'>('Nouns');
  const [selectedVerb, setSelectedVerb] = useState<LevelTwoVerb | 'εἰμί'>('λύω');
  const referenceVerbQuestions = selectedVerb === 'λύω' ? verbQuestions : selectedVerb === 'λαμβάνω' ? lambanoVerbQuestions : eimiQuestions;
  const verbGroups = [...new Set(referenceVerbQuestions.map(({ tense, voice }) => `${tense}|${voice}`))];
  const referenceParticipleQuestions = selectedVerb === 'λύω' ? participleQuestions : selectedVerb === 'λαμβάνω' ? lambanoParticipleQuestions : [];
  const participleGroups = [...new Set(referenceParticipleQuestions.map(({ tense, voice, gender }) => `${tense}|${voice}|${gender}`))];

  return <View>
    <View style={styles.categoryPicker}>{(['Nouns', 'Verbs', 'Participles'] as const).map((section) => <Pressable key={section} accessibilityRole="button" accessibilityState={{ selected: referenceSection === section }} onPress={() => { setReferenceSection(section); if (section === 'Participles' && selectedVerb === 'εἰμί') setSelectedVerb('λύω'); }} style={[styles.categoryButton, referenceSection === section && styles.categoryButtonSelected]}><Text style={[styles.categoryButtonText, referenceSection === section && styles.categoryButtonTextSelected]}>{section}</Text></Pressable>)}</View>
    <Text style={styles.chartLegend}><Text style={styles.chartConnection}>Blue</Text> marks connecting vowels and participle markers; <Text style={styles.chartAugment}>green</Text> marks augments or reduplication; <Text style={styles.chartEnding}>red</Text> marks the remaining endings.</Text>
    {referenceSection === 'Nouns' ? <>
      <Text style={styles.groupLabel}>NOUN PARADIGMS · SINGULAR AND PLURAL</Text>
      {nounReferenceCharts.map((chart) => <View key={chart.title} style={styles.chartCard}>
        <Text style={styles.sectionTitle}>{chart.title}</Text>
        <Text style={styles.chartSubtitle}>{chart.declension} · {chart.gender}</Text>
        <ChartTable headers={['Case', 'Singular', 'Plural']} rows={chart.rows} endingAt={(rowIndex, cellIndex) => cellIndex > 0 ? nounReferenceEndings[`${chart.declension}|${chart.gender}`][rowIndex][cellIndex - 1] : undefined} />
      </View>)}
    </> : <>
      <Text style={styles.groupLabel}>{referenceSection === 'Verbs' ? 'VERB PARADIGMS' : 'PARTICIPLE PARADIGMS'}</Text>
      <View style={styles.referenceVerbPicker}>{(referenceSection === 'Verbs' ? [...levelTwoVerbOptions, 'εἰμί' as const] : levelTwoVerbOptions).map((verb) => <Pressable key={verb} accessibilityRole="button" accessibilityState={{ selected: selectedVerb === verb }} onPress={() => setSelectedVerb(verb)} style={[styles.categoryButton, selectedVerb === verb && styles.categoryButtonSelected]}><Text style={[styles.categoryButtonText, selectedVerb === verb && styles.categoryButtonTextSelected]}>{verb}</Text></Pressable>)}</View>
      {referenceSection === 'Verbs' ? verbGroups.map((group) => {
        const [tense, voice] = group.split('|');
        const groupQuestions = referenceVerbQuestions.filter((question) => question.tense === tense && question.voice === voice);
        const questionSegments = groupQuestions.map((question, index) => {
          if (selectedVerb === 'εἰμί') return { connection: '', ending: eimiReferenceEndings[tense][index] };
          return verbReferenceSegments(question as VerbQuestion, selectedVerb);
        });
        const personLabel = (person: string, number: string) => `${person === 'First' ? '1st' : person === 'Second' ? '2nd' : '3rd'} person ${number.toLowerCase()}`;
        return <View key={group} style={styles.chartCard}>
          <Text style={styles.sectionTitle}>{tense === 'Aorist' && selectedVerb === 'λαμβάνω' ? 'Aorist (2nd)' : tense} · {voiceLabel(voice)}</Text>
          <ChartTable headers={['Person', 'Form']} rows={groupQuestions.map((question) => [personLabel(question.person, question.number), question.answer])} endingAt={(rowIndex, cellIndex) => cellIndex === 1 ? questionSegments[rowIndex].ending : undefined} connectionAt={(rowIndex, cellIndex) => cellIndex === 1 ? questionSegments[rowIndex].connection : undefined} prefixLengthAt={(rowIndex, cellIndex) => cellIndex === 1 ? verbPrefixHighlightLength(groupQuestions[rowIndex], selectedVerb) : 0} />
        </View>;
      }) : participleGroups.map((group) => {
        const [tense, voice, gender] = group.split('|');
        const groupQuestions = referenceParticipleQuestions.filter((question) => question.tense === tense && question.voice === voice && question.gender === gender);
        const grammaticalCases = [...new Set(groupQuestions.map((question) => question.grammaticalCase))];
        const caseForms = grammaticalCases.map((grammaticalCase) => ({
          grammaticalCase,
          singular: groupQuestions.find((question) => question.grammaticalCase === grammaticalCase && question.number === 'Singular'),
          plural: groupQuestions.find((question) => question.grammaticalCase === grammaticalCase && question.number === 'Plural'),
        }));
        return <View key={group} style={styles.chartCard}>
          <Text style={styles.sectionTitle}>{tense === 'Aorist' && selectedVerb === 'λαμβάνω' ? 'Aorist (2nd)' : tense} participle · {voiceLabel(voice)}</Text>
          <Text style={styles.chartSubtitle}>{gender}</Text>
          <ChartTable headers={['Case', 'Singular', 'Plural']} rows={caseForms.map(({ grammaticalCase, singular, plural }) => [grammaticalCase, singular?.answer ?? '—', plural?.answer ?? '—'])} endingAt={(rowIndex, cellIndex) => {
            const caseForm = caseForms[rowIndex];
            if (cellIndex === 1) return caseForm?.singular?.ending;
            if (cellIndex === 2) return caseForm?.plural?.ending;
            return undefined;
          }} connectionRangeAt={(rowIndex, cellIndex) => {
            const caseForm = caseForms[rowIndex];
            const question = cellIndex === 1 ? caseForm?.singular : cellIndex === 2 ? caseForm?.plural : undefined;
            return question ? participleMarkerRange(question, selectedVerb as LevelTwoVerb) : undefined;
          }} prefixLengthAt={(rowIndex, cellIndex) => {
            const caseForm = caseForms[rowIndex];
            const question = cellIndex === 1 ? caseForm?.singular : cellIndex === 2 ? caseForm?.plural : undefined;
            return question ? participlePrefixHighlightLength(question) : 0;
          }} />
        </View>;
      })}
    </>}
  </View>;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('Learn');
  const [studyCategory, setStudyCategory] = useState<StudyCategory>('Nouns');
  const [level, setLevel] = useState<Level>(1);
  const [verbLevel, setVerbLevel] = useState<Level>(1);
  const [participleLevel, setParticipleLevel] = useState<Level>(2);
  const [practiceStarted, setPracticeStarted] = useState(false);
  const [levelOnePatterns, setLevelOnePatterns] = useState<string[]>(levelOnePatternIds);
  const [levelTwoPatterns, setLevelTwoPatterns] = useState<string[]>(levelTwoPatternIds);
  const [patternsExpanded, setPatternsExpanded] = useState(false);
  const [questionOrder, setQuestionOrder] = useState<Question[]>(() => shuffledPracticeQuestions(questions));
  const [nounQuestionOrder, setNounQuestionOrder] = useState<NounQuestion[]>(() => shuffledPracticeQuestions(levelTwoQuestions));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const currentQuestion = level === 1 ? questionOrder[questionIndex] : nounQuestionOrder[questionIndex];
  const question = currentQuestion ?? null;
  const activeQuestionCount = level === 1 ? questionOrder.length : nounQuestionOrder.length;
  const selectedPatterns = level === 1 ? levelOnePatterns : levelTwoPatterns;
  const availablePatterns = level === 1 ? levelOnePatternIds : levelTwoPatternIds;
  const answered = selectedAnswer !== null;
  const isCorrect = question !== null && selectedAnswer === question.answer;

  function nextQuestion() {
    if (!activeQuestionCount || !question) return;
    if (questionIndex === activeQuestionCount - 1) {
      if (level === 1) setQuestionOrder(shuffledPracticeQuestions(questionOrder));
      else setNounQuestionOrder(shuffledPracticeQuestions(nounQuestionOrder));
      setQuestionIndex(0);
    } else {
      setQuestionIndex((index) => index + 1);
    }
    setSelectedAnswer(null);
  }

  useEffect(() => {
    if (!isCorrect) return;
    const timeout = setTimeout(() => {
      nextQuestion();
    }, 850);
    return () => clearTimeout(timeout);
  }, [isCorrect, questionIndex, questionOrder, nounQuestionOrder, level]);

  function startNounLevel(nextLevel: Level) {
    setLevel(nextLevel);
    const patterns = nextLevel === 1 ? levelOnePatterns : levelTwoPatterns;
    if (nextLevel === 1) {
      setQuestionOrder(shuffledPracticeQuestions(questions.filter((item) => patterns.includes(questionPattern(item, nextLevel)))));
    } else {
      setNounQuestionOrder(shuffledPracticeQuestions(levelTwoQuestions.filter((item) => patterns.includes(questionPattern(item, nextLevel)))));
    }
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
    setPracticeStarted(true);
  }

  function returnToLevelPicker() {
    setPracticeStarted(false);
    setPatternsExpanded(false);
    setSelectedAnswer(null);
  }

  function togglePattern(pattern: string) {
    const nextPatterns = selectedPatterns.includes(pattern)
      ? selectedPatterns.filter((selected) => selected !== pattern)
      : [...selectedPatterns, pattern];
    if (level === 1) {
      setLevelOnePatterns(nextPatterns);
      setQuestionOrder(shuffledPracticeQuestions(questions.filter((question) => nextPatterns.includes(questionPattern(question, 1)))));
    } else {
      setLevelTwoPatterns(nextPatterns);
      setNounQuestionOrder(shuffledPracticeQuestions(levelTwoQuestions.filter((question) => nextPatterns.includes(questionPattern(question, 2)))));
    }
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
  }

  function chooseAnswer(answer: string) {
    if (answered || !question) return;
    setSelectedAnswer(answer);
    if (answer === question.answer) setCorrectCount((count) => count + 1);
  }

  const inLesson = activeTab === 'Learn' || activeTab === 'Today';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.app}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>{inLesson && practiceStarted ? (studyCategory === 'Nouns' ? `NOUNS · LEVEL ${level}` : studyCategory === 'Verbs' ? `VERBS · LEVEL ${verbLevel}` : studyCategory === 'Participles' ? `PARTICIPLES · LEVEL ${participleLevel}` : 'εἰμί · LEVEL 1') : 'KOINE TRAINER'}</Text>
              <Text style={styles.title}>{inLesson ? (practiceStarted ? studyCategory === 'Verbs' ? verbLevel === 1 ? 'Choose the ending.' : 'Verb practice' : studyCategory === 'Participles' ? participleLevel === 1 ? 'Participle endings' : 'Participle forms' : studyCategory === 'Eimi' ? 'εἰμί practice' : level === 1 ? 'Choose the ending.' : 'Choose the noun form.' : 'Choose a level.') : activeTab}</Text>
            </View>
            {inLesson && practiceStarted && <View style={styles.streak}><Text style={styles.streakIcon}>✦</Text><Text style={styles.streakText}>{studyCategory === 'Nouns' ? `Level ${level}` : studyCategory === 'Verbs' ? `Level ${verbLevel}` : studyCategory === 'Participles' ? `Level ${participleLevel}` : 'Level 1'}</Text></View>}
          </View>

          {inLesson ? (
            practiceStarted ? <>
              {studyCategory === 'Nouns' ? <>
              <View style={styles.practiceToolbar}>
              <Pressable accessibilityRole="button" onPress={returnToLevelPicker} style={styles.backButton}><Text style={styles.backButtonText}>← All levels</Text></Pressable>
              <View style={styles.toolbarDropdown}><View style={[styles.patternSettings, styles.toolbarPatternSettings]}>
                <Pressable accessibilityRole="button" accessibilityState={{ expanded: patternsExpanded }} onPress={() => setPatternsExpanded((expanded) => !expanded)} style={styles.patternSettingsHeader}>
                  <Text style={styles.patternSettingsTitle}>Question patterns</Text>
                  <Text style={styles.patternSettingsSummary}>{selectedPatterns.length} of {availablePatterns.length} selected {patternsExpanded ? '⌃' : '⌄'}</Text>
                </Pressable>
                {patternsExpanded && <View style={styles.patternOptions}>
                  {availablePatterns.map((pattern) => {
                    const selected = selectedPatterns.includes(pattern);
                    return <Pressable key={pattern} accessibilityRole="checkbox" accessibilityState={{ checked: selected }} onPress={() => togglePattern(pattern)} style={[styles.patternOption, selected && styles.patternOptionSelected]}><Text style={[styles.patternCheck, selected && styles.patternCheckSelected]}>{selected ? '✓' : ''}</Text><Text style={[styles.patternOptionText, selected && styles.patternOptionTextSelected]}>{patternLabels[pattern]}</Text></Pressable>;
                  })}
                </View>}
              </View>
              </View>
              </View>
              {activeQuestionCount > 0 && question ? <>
              <View style={styles.progressCard}>
                <View style={styles.progressHeading}>
                  <View><Text style={styles.cardKicker}>QUESTION {questionIndex + 1} OF {activeQuestionCount}</Text><Text style={styles.progressTitle}>{level === 1 ? 'Declension endings' : 'Noun forms'}</Text></View>
                  <Text style={styles.progressCount}>{correctCount} ✓</Text>
                </View>
                <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${((questionIndex + 1) / activeQuestionCount) * 100}%` }]} /></View>
                <Text style={styles.progressHint}>{level === 1 ? 'First and second declension · 4 cases' : 'Common New Testament nouns · 3 declensions'}</Text>
              </View>

              <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>{level === 1 ? 'Select the correct ending' : 'Select the matching noun form'}</Text></View>
              <View style={styles.promptCard}>
                {level === 2 && <>
                  <Text style={styles.promptKicker}>NOUN · {(question as NounQuestion).meaning.toUpperCase()}</Text>
                  <Text style={styles.declension}>{(question as NounQuestion).lemma}</Text>
                  <View style={styles.divider} />
                </>}
                <View style={styles.detailsRow}>
                  <View style={styles.detail}><Text style={styles.detailLabel}>CASE</Text><Text style={styles.detailValue}>{question.grammaticalCase}</Text></View>
                  <View style={styles.detail}><Text style={styles.detailLabel}>NUMBER</Text><Text style={styles.detailValue}>{question.number}</Text></View>
                  <View style={styles.detail}><Text style={styles.detailLabel}>GENDER</Text><Text style={styles.detailValue}>{question.gender}</Text></View>
                  <View style={styles.detail}><Text style={styles.detailLabel}>DECL.</Text><Text style={styles.detailValue}>{question.declension}</Text></View>
                </View>
              </View>

              <View style={styles.options}>
                {question.options.map((option) => {
                  const correctOption = answered && option === question.answer;
                  const wrongOption = answered && option === selectedAnswer && !isCorrect;
                  return <Pressable key={option} accessibilityRole="button" accessibilityState={{ disabled: answered }} onPress={() => chooseAnswer(option)} style={({ pressed }) => [styles.option, correctOption && styles.optionCorrect, wrongOption && styles.optionWrong, pressed && !answered && styles.pressed]}><Text style={[styles.optionText, (correctOption || wrongOption) && styles.optionTextSelected]}>{option}</Text></Pressable>;
                })}
              </View>

              {answered && <View style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}><Text style={[styles.feedbackTitle, isCorrect ? styles.feedbackCorrectText : styles.feedbackWrongText]}>{isCorrect ? 'Correct' : `Not quite · ${level === 1 ? 'the ending' : 'the form'} is ${question.answer}`}</Text><Text style={styles.feedbackHint}>{isCorrect ? 'Keep going—your forms are taking shape.' : 'Take a moment to notice the form, then continue.'}</Text></View>}
              <Pressable accessibilityRole="button" onPress={nextQuestion} disabled={!answered} style={({ pressed }) => [styles.nextButton, !answered && styles.nextButtonDisabled, pressed && answered && styles.pressed]}><Text style={styles.nextButtonText}>Next question <Text style={styles.nextArrow}>→</Text></Text></Pressable>
              </> : <View style={styles.emptyPatterns}><Text style={styles.sectionTitle}>No patterns selected</Text><Text style={styles.feedbackHint}>Select at least one question pattern above to start practicing.</Text></View>}
              </> : studyCategory === 'Verbs' ? <VerbPractice key={verbLevel} level={verbLevel} onBack={returnToLevelPicker} /> : studyCategory === 'Participles' ? <ParticiplePractice key={participleLevel} level={participleLevel} onBack={returnToLevelPicker} /> : <EimiPractice onBack={returnToLevelPicker} />}
            </> : <>
              <View style={styles.categoryPicker}>
                {(['Nouns', 'Verbs', 'Participles', 'Eimi'] as StudyCategory[]).map((category) => <Pressable key={category} accessibilityRole="button" accessibilityState={{ selected: studyCategory === category }} onPress={() => setStudyCategory(category)} style={[styles.categoryButton, studyCategory === category && styles.categoryButtonSelected]}><Text style={[styles.categoryButtonText, studyCategory === category && styles.categoryButtonTextSelected]}>{category === 'Eimi' ? 'εἰμί' : category}</Text></Pressable>)}
              </View>
              {studyCategory === 'Nouns' ? <>
                <Text style={styles.groupLabel}>NOUN LEVELS</Text>
                {[1, 2].map((item) => <View key={item} style={styles.levelCard}>
                  <View><Text style={styles.sectionTitle}>Level {item}</Text><Text style={styles.feedbackHint}>{item === 1 ? 'Practice declension endings.' : 'Practice complete noun forms.'}</Text></View>
                  <Pressable accessibilityRole="button" onPress={() => startNounLevel(item as Level)} style={styles.startLevelButton}><Text style={styles.startLevelButtonText}>Start →</Text></Pressable>
                </View>)}
              </> : studyCategory === 'Verbs' ? <>
                <Text style={styles.groupLabel}>VERB LEVELS</Text>
                {[1, 2].map((item) => <View key={item} style={styles.levelCard}>
                  <View><Text style={styles.sectionTitle}>Level {item}</Text><Text style={styles.feedbackHint}>{item === 1 ? 'Practice endings without the verb stem.' : 'Choose λύω or λαμβάνω.'}</Text></View>
                  <Pressable accessibilityRole="button" onPress={() => { setVerbLevel(item as Level); setPracticeStarted(true); }} style={styles.startLevelButton}><Text style={styles.startLevelButtonText}>Start →</Text></Pressable>
                </View>)}
              </> : studyCategory === 'Participles' ? <>
                <Text style={styles.groupLabel}>PARTICIPLE LEVELS</Text>
                {[1, 2].map((item) => <View key={item} style={styles.levelCard}>
                  <View><Text style={styles.sectionTitle}>Level {item}</Text><Text style={styles.feedbackHint}>{item === 1 ? 'Practice endings without the verb stem.' : 'Choose λύω or λαμβάνω.'}</Text></View>
                  <Pressable accessibilityRole="button" onPress={() => { setParticipleLevel(item as Level); setPracticeStarted(true); }} style={styles.startLevelButton}><Text style={styles.startLevelButtonText}>Start →</Text></Pressable>
                </View>)}
              </> : <>
                <Text style={styles.groupLabel}>εἰμί LEVELS</Text>
                <View style={styles.levelCard}>
                  <View><Text style={styles.sectionTitle}>Level 1</Text><Text style={styles.feedbackHint}>Practice εἰμί forms.</Text></View>
                  <Pressable accessibilityRole="button" onPress={() => setPracticeStarted(true)} style={styles.startLevelButton}><Text style={styles.startLevelButtonText}>Start →</Text></Pressable>
                </View>
              </>}
            </>
          ) : activeTab === 'Reference' ? <ReferenceScreen /> : (
            <View style={styles.promptCard}><Text style={styles.declension}>{activeTab === 'Progress' ? 'Practice as you learn' : 'Keep building your Greek.'}</Text><Text style={styles.feedbackHint}>Your declension practice is ready in the Learn tab.</Text><Pressable onPress={() => setActiveTab('Learn')} style={styles.nextButton}><Text style={styles.nextButtonText}>Go to Level 1 →</Text></Pressable></View>
          )}
        </ScrollView>

        <View style={styles.tabBar}>{tabs.map((tab, index) => { const selected = tab === activeTab; return <Pressable key={tab} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setActiveTab(tab)} style={styles.tab}><Text style={[styles.tabIcon, selected && styles.selectedTabText]}>{['⌂', '▤', '▦', '◷', '○'][index]}</Text><Text style={[styles.tabLabel, selected && styles.selectedTabText]}>{tab}</Text></Pressable>; })}</View>
      </View>
    </SafeAreaView>
  );
}

const colors = { ink: '#292C27', muted: '#77796F', paper: '#F7F5EF', white: '#FFFFFF', green: '#526A52', greenLight: '#E8EDE4', gold: '#B98743', line: '#E8E5DC' };

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.paper }, app: { flex: 1 }, content: { paddingHorizontal: 24, paddingTop: 22, paddingBottom: 26 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 26 }, eyebrow: { color: colors.green, fontSize: 10, fontWeight: '700', letterSpacing: 1.7, marginBottom: 9 }, title: { color: colors.ink, fontSize: 27, fontWeight: '600', letterSpacing: -0.7 },
  streak: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0E7D7', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 8, marginTop: 4 }, streakIcon: { color: colors.gold, fontSize: 14, marginRight: 5 }, streakText: { color: '#6D5B40', fontSize: 11, fontWeight: '600' },
  progressCard: { backgroundColor: colors.green, borderRadius: 18, padding: 19, marginBottom: 27 }, progressHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 17 }, cardKicker: { color: '#D6E0D2', fontSize: 9, fontWeight: '700', letterSpacing: 1.3, marginBottom: 7 }, progressTitle: { color: colors.white, fontSize: 16, fontWeight: '600' }, progressCount: { color: colors.white, fontSize: 15, fontWeight: '600' }, progressTrack: { height: 5, borderRadius: 5, backgroundColor: '#81917C', overflow: 'hidden', marginBottom: 10 }, progressFill: { height: '100%', backgroundColor: '#F0D29B', borderRadius: 5 }, progressHint: { color: '#D6E0D2', fontSize: 12 },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13 }, sectionTitle: { color: colors.ink, fontSize: 17, fontWeight: '600', letterSpacing: -0.2 }, promptCard: { backgroundColor: colors.white, borderRadius: 18, padding: 21, borderWidth: 1, borderColor: colors.line, marginBottom: 17 }, promptKicker: { color: colors.green, fontSize: 9, fontWeight: '700', letterSpacing: 1.5 }, declension: { color: colors.ink, fontSize: 24, fontWeight: '600', marginTop: 7 }, divider: { height: 1, backgroundColor: colors.line, marginVertical: 18 }, detailsRow: { flexDirection: 'row', justifyContent: 'space-between' }, detail: { flex: 1 }, detailLabel: { color: colors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 1 }, detailValue: { color: colors.ink, fontSize: 13, fontWeight: '600', marginTop: 6 },
  options: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, marginBottom: 15 }, option: { width: '48%', minHeight: 62, borderRadius: 14, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }, optionCorrect: { backgroundColor: colors.greenLight, borderColor: colors.green }, optionWrong: { backgroundColor: '#F8EAE4', borderColor: '#B95E45' }, optionText: { color: colors.ink, fontSize: 26, fontWeight: '500' }, optionTextSelected: { color: colors.green }, pressed: { opacity: 0.78 },
  feedback: { borderRadius: 13, padding: 14, marginBottom: 15 }, feedbackCorrect: { backgroundColor: colors.greenLight }, feedbackWrong: { backgroundColor: '#F8EAE4' }, feedbackTitle: { fontSize: 14, fontWeight: '700' }, feedbackCorrectText: { color: colors.green }, feedbackWrongText: { color: '#9E4B36' }, feedbackHint: { color: colors.muted, fontSize: 12, marginTop: 5, lineHeight: 18 }, nextButton: { minHeight: 52, borderRadius: 14, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', marginTop: 4 }, nextButtonDisabled: { backgroundColor: '#A9B1A5' }, nextButtonText: { color: colors.white, fontSize: 15, fontWeight: '700' }, nextArrow: { fontSize: 18 },
  categoryPicker: { flexDirection: 'row', gap: 9, marginBottom: 20 }, categoryButton: { borderRadius: 13, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white, paddingHorizontal: 12, paddingVertical: 11 }, categoryButtonSelected: { backgroundColor: colors.green, borderColor: colors.green }, categoryButtonText: { color: colors.muted, fontSize: 13, fontWeight: '700' }, categoryButtonTextSelected: { color: colors.white }, groupLabel: { color: colors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 1.3, marginBottom: 9 },
  levelCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 18, marginBottom: 12 }, startLevelButton: { backgroundColor: colors.green, borderRadius: 11, paddingHorizontal: 16, paddingVertical: 11 }, startLevelButtonText: { color: colors.white, fontSize: 13, fontWeight: '700' }, practiceToolbar: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 20 }, toolbarDropdown: { flex: 1 }, toolbarPatternSettings: { marginBottom: 0 }, backButton: { alignSelf: 'flex-start', marginBottom: 0, paddingVertical: 13, paddingRight: 2 }, backButtonText: { color: colors.green, fontSize: 13, fontWeight: '700' },
  referenceVerbPicker: { flexDirection: 'row', gap: 9, marginBottom: 20 }, chartCard: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 16, marginBottom: 12 }, chartSubtitle: { color: colors.muted, fontSize: 11, marginTop: 5, marginBottom: 12 }, chartLegend: { color: colors.muted, fontSize: 11, marginTop: -10, marginBottom: 16 }, chartHeaderRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.line, paddingVertical: 8 }, chartRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.line, paddingVertical: 8 }, chartHeaderCell: { flex: 1, color: colors.muted, fontSize: 10, fontWeight: '700' }, chartCell: { flex: 1, color: colors.ink, fontSize: 12 }, chartCaseCell: { flex: 1.1 }, chartGreekCell: { fontSize: 15, fontWeight: '500' }, chartEnding: { color: '#B34432', fontWeight: '700' }, chartConnection: { color: '#2876B5', fontWeight: '700' }, chartAugment: { color: '#168A3A', fontWeight: '700' },
  levelPicker: { flexDirection: 'row', gap: 9, marginBottom: 15 }, levelButton: { borderRadius: 12, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white, paddingHorizontal: 16, paddingVertical: 9 }, levelButtonSelected: { backgroundColor: colors.green, borderColor: colors.green }, levelButtonText: { color: colors.muted, fontSize: 12, fontWeight: '600' }, levelButtonTextSelected: { color: colors.white },
  patternSettings: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 14, marginBottom: 20, overflow: 'hidden' }, patternSettingsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 13 }, patternSettingsTitle: { color: colors.ink, fontSize: 13, fontWeight: '700' }, patternSettingsSummary: { color: colors.green, fontSize: 11, fontWeight: '600' }, patternOptions: { borderTopWidth: 1, borderTopColor: colors.line, paddingHorizontal: 13, paddingVertical: 8 }, patternOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }, patternOptionSelected: {}, patternCheck: { width: 19, height: 19, textAlign: 'center', overflow: 'hidden', borderWidth: 1, borderColor: '#B8B9B1', borderRadius: 5, marginRight: 10, color: colors.white, fontSize: 12, lineHeight: 17 }, patternCheckSelected: { backgroundColor: colors.green, borderColor: colors.green }, patternOptionText: { color: colors.muted, fontSize: 12 }, patternOptionTextSelected: { color: colors.ink, fontWeight: '600' }, emptyPatterns: { backgroundColor: colors.white, borderRadius: 18, padding: 21, borderWidth: 1, borderColor: colors.line },
  tabBar: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: colors.white, borderTopColor: colors.line, borderTopWidth: 1, paddingTop: 10, paddingBottom: 8 }, tab: { alignItems: 'center', minWidth: 58 }, tabIcon: { color: '#92948B', fontSize: 19, height: 23 }, tabLabel: { color: '#92948B', fontSize: 10, marginTop: 2 }, selectedTabText: { color: colors.green, fontWeight: '700' },
});
