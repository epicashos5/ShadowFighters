import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function App() {
  const [hp, setHp] = useState(100);
  const [enemy, setEnemy] = useState(100);
  const [position, setPosition] = useState(0);
  const [message, setMessage] = useState('استعد للقتال!');
  const [round, setRound] = useState(1);

  const attack = () => {
    if (enemy <= 0 || hp <= 0) return;
    if (Math.abs(position) > 1) {
      setMessage('اقترب من العدو أولاً!');
      return;
    }
    const next = Math.max(0, enemy - 15);
    setEnemy(next);
    setMessage(next === 0 ? 'انتصرت! ملك البلازما فاز!' : 'ضربة قوية!');
  };

  const defend = () => {
    setHp(v => Math.min(100, v + 5));
    setMessage('استعدت بعض طاقتك!');
  };

  const move = (v) => {
    setPosition(p => Math.max(-2, Math.min(2, p + v)));
    setMessage('تتحرك داخل ساحة المعركة!');
  };

  const restart = () => {
    setHp(100);
    setEnemy(100);
    setPosition(0);
    setRound(r => r + 1);
    setMessage('بدأت جولة جديدة!');
  };

  return (
    <View style={s.container}>
      <Text style={s.logo}>SHADOW</Text>
      <Text style={s.logoRed}>FIGHTERS</Text>
      <Text style={s.subtitle}>أبطال الظلام</Text>

      <View style={s.stats}>
        <View style={s.stat}>
          <Text style={s.white}>ملك البلازما</Text>
          <Text style={s.purple}>صحتك: {hp}/100</Text>
          <View style={s.bar}><View style={[s.fill,{width:hp+'%',backgroundColor:'#a855f7'}]}/></View>
        </View>
        <Text style={s.vs}>VS</Text>
        <View style={s.stat}>
          <Text style={s.white}>الساموراي</Text>
          <Text style={s.red}>صحته: {enemy}/100</Text>
          <View style={s.bar}><View style={[s.fill,{width:enemy+'%',backgroundColor:'#ef4444'}]}/></View>
        </View>
      </View>

      <View style={s.arena}>
        <Text style={s.moon}>🌕</Text>
        <Text style={s.fighters}>
          {position < 0 ? '🦹‍♂️      ' : '🦹‍♂️'}
          {'      '}
          {position > 0 ? '🥷' : '🥷'}
        </Text>
        <Text style={s.ground}>━━━━━━━━━━━━━━━━</Text>
        <Text style={s.arenaName}>ساحة القمر الأحمر</Text>
      </View>

      <Text style={s.message}>{message}</Text>
      <Text style={s.round}>الجولة رقم {round}</Text>

      <View style={s.controls}>
        <Pressable style={s.move} onPress={() => move(-1)}>
          <Text style={s.buttonText}>◀</Text>
        </Pressable>
        <Pressable style={s.move} onPress={() => move(1)}>
          <Text style={s.buttonText}>▶</Text>
        </Pressable>
      </View>

      <View style={s.controls}>
        <Pressable style={s.defend} onPress={defend}>
          <Text style={s.buttonText}>دفاع</Text>
        </Pressable>
        <Pressable style={s.attack} onPress={attack}>
          <Text style={s.buttonText}>هجوم ⚔️</Text>
        </Pressable>
      </View>

      {(enemy === 0 || hp === 0) && (
        <Pressable style={s.restart} onPress={restart}>
          <Text style={s.buttonText}>جولة جديدة</Text>
        </Pressable>
      )}

      <Text style={s.footer}>SHADOW FIGHTERS © 2026</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:'#090711',alignItems:'center',justifyContent:'center',padding:18},
  logo:{color:'#eee0ff',fontSize:39,fontWeight:'900',letterSpacing:5},
  logoRed:{color:'#ef334e',fontSize:39,fontWeight:'900',letterSpacing:4},
  subtitle:{color:'#c084fc',fontSize:19,marginBottom:35},
  stats:{flexDirection:'row',alignItems:'center',width:'100%',gap:8},
  stat:{flex:1},
  white:{color:'white',fontWeight:'bold',textAlign:'center'},
  purple:{color:'#c084fc',textAlign:'center',margin:5},
  red:{color:'#fb7185',textAlign:'center',margin:5},
  vs:{color:'white',fontWeight:'900'},
  bar:{height:12,backgroundColor:'#30283b',borderRadius:8,overflow:'hidden'},
  fill:{height:12,borderRadius:8},
  arena:{height:230,width:'100%',backgroundColor:'#21132d',borderColor:'#853b9c',borderWidth:2,borderRadius:18,marginVertical:25,alignItems:'center',justifyContent:'center'},
  moon:{fontSize:65},
  fighters:{fontSize:48,marginTop:12},
  ground:{color:'#a855f7',fontSize:20},
  arenaName:{color:'#d8b4fe',marginTop:12,fontWeight:'bold'},
  message:{color:'white',fontSize:17,fontWeight:'bold',marginBottom:8,textAlign:'center'},
  round:{color:'#aaa',marginBottom:15},
  controls:{flexDirection:'row',justifyContent:'center',gap:18,marginVertical:7},
  move:{backgroundColor:'#38234d',padding:17,width:85,alignItems:'center',borderRadius:14},
  defend:{backgroundColor:'#315477',padding:17,width:120,alignItems:'center',borderRadius:14},
  attack:{backgroundColor:'#a51f3c',padding:17,width:140,alignItems:'center',borderRadius:14},
  buttonText:{color:'white',fontSize:19,fontWeight:'900'},
  restart:{backgroundColor:'#7c3aed',padding:15,borderRadius:12,marginTop:12},
  footer:{color:'#75667e',fontSize:11,marginTop:22}
});
