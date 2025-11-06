import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, TextInput, RadioButton, Button, Card, Title } from 'react-native-paper';
// Import the JSON data
import surveyData from '../data2 (1).json';

const tamilMenQuestions = surveyData.tamil.men.part_1_background_and_clinical.section_a_background_variables;

export default function TamilMenQuestions() {
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});

  const handleAnswer = (number: string, value: string) => {
    setAnswers(prev => ({ ...prev, [number]: value }));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>ஆண்கள் - பின்னணி கேள்விகள்</Text>
      {tamilMenQuestions.map((q, idx) => (
        <Card key={q.number} style={styles.card}>
          <Card.Content>
            <Title>{q.number}. {q.question}</Title>
            {q.type === 'fillup' && (
              <TextInput
                mode="outlined"
                value={answers[q.number] || ''}
                onChangeText={text => handleAnswer(q.number, text)}
                placeholder="பதிலை உள்ளிடவும்..."
                style={styles.input}
              />
            )}
            {q.type === 'mcq' && q.options && (
              <RadioButton.Group
                onValueChange={value => handleAnswer(q.number, value)}
                value={answers[q.number] || ''}
              >
                {q.options.map((option, i) => (
                  <View key={i} style={styles.radioRow}>
                    <RadioButton value={option} />
                    <Text>{option}</Text>
                  </View>
                ))}
              </RadioButton.Group>
            )}
          </Card.Content>
        </Card>
      ))}
      <Button mode="contained" style={styles.submit} onPress={() => console.log('Answers:', answers)}>
        சமர்ப்பிக்கவும்
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#006dab', textAlign: 'center' },
  card: { marginBottom: 12 },
  input: { marginTop: 8 },
  radioRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  submit: { margin: 20 }
});