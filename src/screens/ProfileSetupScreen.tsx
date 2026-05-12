import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';

interface ProfileSetupScreenProps {
  onBack: () => void;
  onComplete: () => void;
}

export default function ProfileSetupScreen({ onBack, onComplete }: ProfileSetupScreenProps) {
  const [nickname, setNickname] = useState('');
  const [gender, setGender] = useState<'female' | 'male'>('female');
  const [height, setHeight] = useState('165');
  const [weight, setWeight] = useState('55');
  const [goal, setGoal] = useState<'lose' | 'gain' | 'maintain'>('lose');

  return (
    <View style={styles.container}>
      <View style={styles.statusBar}>
        <Text style={styles.time}>9:41</Text>
        <View style={styles.statusIcons}>
          <Icon name="signal" size={12} color={colors.text.primary} />
          <Icon name="wifi" size={12} color={colors.text.primary} />
          <Icon name="battery-full" size={14} color={colors.text.primary} />
        </View>
      </View>
      <View style={styles.navBar}>
        <TouchableOpacity onPress={onBack}>
          <Icon name="chevron-left" size={20} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>完善资料</Text>
        <View style={styles.empty} />
      </View>
      <View style={styles.spacer} />
      <View style={styles.avatarBox}>
        <View style={styles.avBg}>
          <Icon name="camera" size={28} color={colors.purple.mid} />
        </View>
        <Text style={styles.uploadText}>上传头像</Text>
      </View>
      <View style={styles.spacerSmall} />
      <View style={styles.formBox}>
        <View style={styles.formItem}>
          <Text style={styles.label}>昵称</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="请输入昵称"
              placeholderTextColor={colors.text.tertiary}
              value={nickname}
              onChangeText={setNickname}
            />
          </View>
        </View>
        <View style={styles.formItem}>
          <Text style={styles.label}>性别</Text>
          <View style={styles.genderRow}>
            <TouchableOpacity
              style={[styles.genderBtn, gender === 'female' ? styles.activeGender : styles.inactiveGender]}
              onPress={() => setGender('female')}
            >
              <Icon name="user" size={14} color={gender === 'female' ? colors.white : colors.text.secondary} />
              <Text style={gender === 'female' ? styles.activeGenderText : styles.inactiveGenderText}>女</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.genderBtn, gender === 'male' ? styles.activeGender : styles.inactiveGender]}
              onPress={() => setGender('male')}
            >
              <Icon name="user" size={14} color={gender === 'male' ? colors.white : colors.text.secondary} />
              <Text style={gender === 'male' ? styles.activeGenderText : styles.inactiveGenderText}>男</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.rowContainer}>
          <View style={styles.formItemHalf}>
            <Text style={styles.label}>身高(cm)</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={height}
                onChangeText={setHeight}
                keyboardType="numeric"
              />
            </View>
          </View>
          <View style={styles.formItemHalf}>
            <Text style={styles.label}>体重(kg)</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>
        <View style={styles.formItem}>
          <Text style={styles.label}>目标</Text>
          <View style={styles.goalRow}>
            <TouchableOpacity
              style={[styles.goalBtn, goal === 'lose' ? styles.activeGoal : styles.inactiveGoal]}
              onPress={() => setGoal('lose')}
            >
              <Text style={goal === 'lose' ? styles.activeGoalText : styles.inactiveGoalText}>减脂</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.goalBtn, goal === 'gain' ? styles.activeGoal : styles.inactiveGoal]}
              onPress={() => setGoal('gain')}
            >
              <Text style={goal === 'gain' ? styles.activeGoalText : styles.inactiveGoalText}>增肌</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.goalBtn, goal === 'maintain' ? styles.activeGoal : styles.inactiveGoal]}
              onPress={() => setGoal('maintain')}
            >
              <Text style={goal === 'maintain' ? styles.activeGoalText : styles.inactiveGoalText}>维持</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.spacer} />
      <TouchableOpacity style={styles.doneButton} onPress={onComplete}>
        <Text style={styles.doneText}>完成</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    paddingTop: 44,
    paddingBottom: 28,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 20,
  },
  time: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text.primary,
  },
  statusIcons: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  navTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.primary,
  },
  empty: {
    width: 20,
    height: 20,
  },
  spacer: {
    height: 24,
  },
  spacerSmall: {
    height: 20,
  },
  avatarBox: {
    alignItems: 'center',
    gap: 8,
  },
  avBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.bg.purple.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadText: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  formBox: {
    gap: 14,
  },
  formItem: {
    gap: 6,
  },
  label: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  inputContainer: {
    height: 40,
    backgroundColor: colors.bg.purple.soft,
    borderRadius: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  input: {
    fontSize: 12,
    color: colors.text.primary,
  },
  rowContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  formItemHalf: {
    flex: 1,
    gap: 6,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 10,
  },
  genderBtn: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  activeGender: {
    backgroundColor: colors.purple.primary,
  },
  inactiveGender: {
    backgroundColor: colors.bg.purple.soft,
  },
  activeGenderText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.white,
  },
  inactiveGenderText: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  goalRow: {
    flexDirection: 'row',
    gap: 8,
  },
  goalBtn: {
    flex: 1,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeGoal: {
    backgroundColor: colors.bg.green.light,
  },
  inactiveGoal: {
    backgroundColor: colors.bg.purple.soft,
  },
  activeGoalText: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.green.dark,
  },
  inactiveGoalText: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  doneButton: {
    height: 46,
    backgroundColor: colors.purple.primary,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
});
