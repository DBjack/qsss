import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';

interface LoginScreenProps {
  onLogin: () => void;
  onRegister: () => void;
  onSkip: () => void;
}

export default function LoginScreen({ onLogin, onRegister, onSkip }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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
      <View style={styles.spacer} />
      <View style={styles.logoBox}>
        <View style={styles.miniLogo}>
          <Icon name="leaf" size={32} color={colors.white} />
        </View>
        <Text style={styles.welcomeText}>欢迎回来</Text>
        <Text style={styles.welcomeSubtitle}>登录开启你的轻食生活</Text>
      </View>
      <View style={styles.spacer} />
      <View style={styles.formBox}>
        <View style={styles.field}>
          <Icon name="mail" size={16} color={colors.purple.mid} />
          <TextInput
            style={styles.input}
            placeholder="请输入手机号/邮箱"
            placeholderTextColor={colors.text.tertiary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>
        <View style={styles.field}>
          <Icon name="lock" size={16} color={colors.purple.mid} />
          <TextInput
            style={styles.input}
            placeholder="请输入密码"
            placeholderTextColor={colors.text.tertiary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Icon name={showPassword ? 'eye' : 'eye-off'} size={16} color={colors.text.tertiary} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.forgotButton}>
          <Text style={styles.forgotText}>忘记密码？</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.spacerSmall} />
      <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
        <Text style={styles.loginText}>登 录</Text>
      </TouchableOpacity>
      <View style={styles.spacerMini} />
      <TouchableOpacity style={styles.registerButton} onPress={onRegister}>
        <Text style={styles.registerText}>注 册 新 账 号</Text>
      </TouchableOpacity>
      <View style={styles.spacer} />
      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>其他方式登录</Text>
        <View style={styles.divider} />
      </View>
      <View style={styles.spacerMini} />
      <View style={styles.socialRow}>
        <TouchableOpacity style={[styles.socialBtn, { backgroundColor: colors.bg.green.light }]}>
          <Icon name="message-circle" size={18} color={colors.green.dark} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.socialBtn, { backgroundColor: colors.bg.purple.light }]}>
          <Icon name="apple" size={18} color={colors.purple.dark} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.socialBtn, { backgroundColor: '#FFE5EC' }]}>
          <Icon name="phone" size={18} color={colors.pink} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
        <Text style={styles.skipText}>跳过登录</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 28,
    paddingTop: 44,
    paddingBottom: 32,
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
  spacer: {
    height: 32,
  },
  spacerSmall: {
    height: 20,
  },
  spacerMini: {
    height: 16,
  },
  logoBox: {
    alignItems: 'center',
    gap: 12,
  },
  miniLogo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.purple.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text.primary,
  },
  welcomeSubtitle: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  formBox: {
    gap: 14,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    backgroundColor: colors.bg.purple.soft,
    borderRadius: 24,
    paddingHorizontal: 18,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: colors.text.primary,
  },
  forgotButton: {
    alignItems: 'flex-end',
  },
  forgotText: {
    fontSize: 11,
    color: colors.purple.mid,
  },
  loginButton: {
    height: 48,
    backgroundColor: colors.purple.primary,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
    letterSpacing: 4,
  },
  registerButton: {
    height: 48,
    backgroundColor: colors.white,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.purple.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.purple.mid,
    letterSpacing: 2,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border.mid,
  },
  dividerText: {
    fontSize: 10,
    color: colors.text.tertiary,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  socialBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButton: {
    position: 'absolute',
    bottom: 20,
    right: 28,
  },
  skipText: {
    fontSize: 12,
    color: colors.text.secondary,
  },
});
