import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Card from '../components/Card';
import colors from '../theme/colors';

export default function CryAnalysisScreen({ navigation }) {
  const [isRecording, setIsRecording] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const cryTypes = [
    { type: 'Hunger', icon: 'restaurant', color: colors.warning, percentage: 45 },
    { type: 'Discomfort', icon: 'sad', color: colors.danger, percentage: 30 },
    { type: 'Sleepiness', icon: 'moon', color: colors.purple, percentage: 25 },
  ];

  const recentAnalyses = [
    { id: 1, time: '2 hours ago', type: 'Hunger', confidence: 92 },
    { id: 2, time: '5 hours ago', type: 'Sleepiness', confidence: 88 },
    { id: 3, time: '8 hours ago', type: 'Discomfort', confidence: 85 },
  ];

  const handleRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setAnalysisResult({
          type: 'Hunger',
          confidence: 92,
          recommendation: 'Your baby might be hungry. Try feeding them.',
        });
      }, 3000);
    }
  };

  return (
    <View style={styles.container}>
      <Header 
        title="Cry Analysis" 
        subtitle="Understand your baby's needs"
        onProfilePress={() => navigation.navigate('Profile')}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.recordCard}>
          <Text style={styles.recordTitle}>Analyze Baby's Cry</Text>
          <Text style={styles.recordSubtitle}>
            Tap the button to start recording
          </Text>
          
          <TouchableOpacity 
            style={[styles.recordButton, isRecording && styles.recordingButton]}
            onPress={handleRecord}
            activeOpacity={0.8}
          >
            <View style={styles.recordButtonInner}>
              <Ionicons 
                name={isRecording ? 'stop' : 'mic'} 
                size={48} 
                color={colors.white} 
              />
            </View>
          </TouchableOpacity>
          
          {isRecording && (
            <View style={styles.recordingIndicator}>
              <View style={styles.pulse} />
              <Text style={styles.recordingText}>Recording...</Text>
            </View>
          )}
        </Card>

        {analysisResult && (
          <Card style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Ionicons name="checkmark-circle" size={32} color={colors.success} />
              <Text style={styles.resultTitle}>Analysis Complete</Text>
            </View>
            
            <View style={styles.resultContent}>
              <Text style={styles.resultType}>{analysisResult.type}</Text>
              <View style={styles.confidenceBar}>
                <View 
                  style={[
                    styles.confidenceFill, 
                    { width: `${analysisResult.confidence}%` }
                  ]} 
                />
              </View>
              <Text style={styles.confidenceText}>
                {analysisResult.confidence}% Confidence
              </Text>
            </View>

            <View style={styles.recommendationBox}>
              <Ionicons name="bulb-outline" size={20} color={colors.warning} />
              <Text style={styles.recommendationText}>
                {analysisResult.recommendation}
              </Text>
            </View>
          </Card>
        )}

        <Text style={styles.sectionTitle}>Cry Pattern Insights</Text>
        
        <View style={styles.insightsGrid}>
          {cryTypes.map((item, index) => (
            <Card key={index} style={styles.insightCard}>
              <View style={[styles.insightIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <Text style={styles.insightType}>{item.type}</Text>
              <Text style={styles.insightPercentage}>{item.percentage}%</Text>
              <Text style={styles.insightLabel}>This week</Text>
            </Card>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent Analyses</Text>
        
        {recentAnalyses.map((item) => (
          <Card key={item.id} style={styles.historyCard}>
            <View style={styles.historyContent}>
              <View style={styles.historyLeft}>
                <Text style={styles.historyType}>{item.type}</Text>
                <Text style={styles.historyTime}>{item.time}</Text>
              </View>
              <View style={styles.historyRight}>
                <Text style={styles.historyConfidence}>{item.confidence}%</Text>
                <Text style={styles.historyLabel}>Confidence</Text>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  recordCard: {
    alignItems: 'center',
    paddingVertical: 32,
    marginTop: 10,
  },
  recordTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  recordSubtitle: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 24,
  },
  recordButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  recordingButton: {
    backgroundColor: colors.danger,
  },
  recordButtonInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordingIndicator: {
    marginTop: 20,
    alignItems: 'center',
  },
  pulse: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.danger,
    marginBottom: 8,
  },
  recordingText: {
    fontSize: 16,
    color: colors.danger,
    fontWeight: '600',
  },
  resultCard: {
    marginTop: 16,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 12,
  },
  resultContent: {
    alignItems: 'center',
    marginBottom: 16,
  },
  resultType: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 12,
  },
  confidenceBar: {
    width: '100%',
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  confidenceFill: {
    height: '100%',
    backgroundColor: colors.success,
  },
  confidenceText: {
    fontSize: 14,
    color: colors.textLight,
  },
  recommendationBox: {
    flexDirection: 'row',
    backgroundColor: colors.lightYellow,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 24,
    marginBottom: 16,
  },
  insightsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  insightCard: {
    width: '31%',
    alignItems: 'center',
    paddingVertical: 20,
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  insightType: {
    fontSize: 12,
    color: colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  insightPercentage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  insightLabel: {
    fontSize: 10,
    color: colors.textLight,
  },
  historyCard: {
    marginBottom: 12,
  },
  historyContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyLeft: {
    flex: 1,
  },
  historyType: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  historyTime: {
    fontSize: 12,
    color: colors.textLight,
  },
  historyRight: {
    alignItems: 'flex-end',
  },
  historyConfidence: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.success,
  },
  historyLabel: {
    fontSize: 11,
    color: colors.textLight,
  },
});
