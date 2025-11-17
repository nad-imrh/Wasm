import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { texts } = await request.json()

    if (!Array.isArray(texts) || texts.length === 0) {
      return NextResponse.json({ error: 'Invalid texts array' }, { status: 400 })
    }

    console.log('[v0] Sentiment API: Analyzing', texts.length, 'texts')

    const results = texts.map((text) => analyzeSentiment(text))

    console.log('[v0] Sentiment API: Completed analysis for', results.length, 'texts')

    return NextResponse.json({ sentiments: results })
  } catch (error) {
    console.error('[v0] Sentiment API error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze sentiment' },
      { status: 500 }
    )
  }
}

function analyzeSentiment(text: string) {
  const lower = text.toLowerCase()
  
  // Enhanced sentiment lexicons
  const positiveWords = [
    'love', 'great', 'awesome', 'amazing', 'excellent', 'fantastic', 'best', 'wonderful', 
    'perfect', 'good', 'happy', 'excited', 'beautiful', 'fun', 'enjoy', 'brilliant', 
    'outstanding', 'superb', 'delightful', 'incredible', 'fabulous', 'lovely', 'nice',
    'appreciate', 'thanks', 'grateful', 'yay', 'wow', 'congrats', 'celebrate', 'win',
    'success', 'proud', 'pleasure', 'blessing', 'joy', 'smile', 'laugh'
  ]
  
  const negativeWords = [
    'hate', 'bad', 'terrible', 'awful', 'worst', 'horrible', 'poor', 'disappointing', 
    'sad', 'angry', 'upset', 'fail', 'broken', 'problem', 'issue', 'ugly', 'disgusting',
    'pathetic', 'useless', 'stupid', 'dumb', 'annoying', 'frustrating', 'disaster',
    'trash', 'garbage', 'sucks', 'lame', 'boring', 'painful', 'suffering', 'cry',
    'regret', 'mistake', 'sorry', 'apologize'
  ]
  
  const negationWords = ['not', 'no', "n't", 'never', 'neither', 'nobody', 'nothing', 'nowhere']
  
  // Check for emojis
  const positiveEmojis = ['😊', '😄', '😃', '🙂', '😁', '🥰', '😍', '🎉', '❤️', '💕', '👍', '✨', '🌟', '💯', '🔥']
  const negativeEmojis = ['😢', '😭', '😞', '😔', '😡', '😠', '💔', '👎', '😤', '😩', '🤬']
  
  let positiveScore = 0
  let negativeScore = 0
  
  // Count emoji sentiments
  positiveEmojis.forEach(emoji => {
    positiveScore += (text.match(new RegExp(emoji, 'g')) || []).length * 1.5
  })
  
  negativeEmojis.forEach(emoji => {
    negativeScore += (text.match(new RegExp(emoji, 'g')) || []).length * 1.5
  })
  
  // Tokenize text
  const words = lower.split(/\s+/)
  
  // Analyze with negation handling
  for (let i = 0; i < words.length; i++) {
    const word = words[i].replace(/[^\w]/g, '')
    const prevWord = i > 0 ? words[i - 1].replace(/[^\w]/g, '') : ''
    
    const hasNegation = negationWords.includes(prevWord)
    
    if (positiveWords.includes(word)) {
      if (hasNegation) {
        negativeScore += 1.2  // "not good" becomes negative
      } else {
        positiveScore += 1
      }
    }
    
    if (negativeWords.includes(word)) {
      if (hasNegation) {
        positiveScore += 0.8  // "not bad" becomes slightly positive
      } else {
        negativeScore += 1
      }
    }
  }
  
  // Check for exclamation marks (amplification)
  const exclamations = (text.match(/!/g) || []).length
  if (positiveScore > negativeScore) {
    positiveScore += exclamations * 0.3
  } else if (negativeScore > positiveScore) {
    negativeScore += exclamations * 0.3
  }
  
  // Check for question marks (uncertainty - tends toward neutral)
  const questions = (text.match(/\?/g) || []).length
  const neutralScore = questions * 0.5
  
  // Calculate final sentiment
  const total = positiveScore + negativeScore + neutralScore + 1 // +1 to avoid division by zero
  const posRatio = positiveScore / total
  const negRatio = negativeScore / total
  
  let label: 'positive' | 'negative' | 'neutral'
  let score: number
  
  if (posRatio > 0.35) {
    label = 'positive'
    score = Math.min(0.95, 0.5 + posRatio)
  } else if (negRatio > 0.35) {
    label = 'negative'
    score = Math.min(0.95, 0.5 + negRatio)
  } else {
    label = 'neutral'
    score = 0.6 + (neutralScore / total)
  }
  
  return {
    label,
    score,
    all: [
      { label: 'positive', score: posRatio },
      { label: 'negative', score: negRatio },
      { label: 'neutral', score: 1 - posRatio - negRatio }
    ]
  }
}
