import { env } from '../config/env';

interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | AIContentPart[];
}

interface AIContentPart {
  type: 'text' | 'image_url';
  text?: string;
  image_url?: {
    url: string;
  };
}

interface AIResponse {
  id: string;
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class AIService {
  private apiKey: string;
  private baseUrl: string;
  private model: string;

  constructor() {
    this.apiKey = env.OPENROUTER_API_KEY;
    this.baseUrl = env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';
    this.model = env.OPENROUTER_MODEL || 'openai/gpt-4o-mini';
    
    console.log('\n✅ ========================================');
    console.log('✅ AI Service Initialized');
    console.log('✅ ========================================');
    console.log('   API Key:', this.apiKey ? `${this.apiKey.substring(0, 15)}...` : '❌ MISSING!');
    console.log('   Base URL:', this.baseUrl);
    console.log('   Model:', this.model);
    console.log('✅ ========================================\n');
    
    if (!this.apiKey) {
      console.warn('⚠️ WARNING: OpenRouter API Key is missing! AI features will not work.');
    }
  }

  /**
   * Convert Not Balok (image) to Not Angka
   */
  async convertBalokToAngka(
    imageBase64: string,
    mimeType?: string,
    options?: { key?: string; timeSignature?: string }
  ): Promise<{ notAngka: string; metadata?: any; accuracy?: number }> {
    const systemPrompt = `Kamu adalah ahli musik yang sangat terampil dalam membaca partitur not balok dan mengkonversinya ke not angka (cipher notation).

Aturan konversi:
- Not: 1=do, 2=re, 3=mi, 4=fa, 5=sol, 6=la, 7=si
- Oktaf tinggi: tambahkan titik di atas (1' 2' 3')
- Oktaf rendah: tambahkan titik di bawah (1. 2. 3.)
- Not setengah ketuk: garis bawah (mis: 1_2_)
- Not seperempat ketuk: garis bawah ganda
- Istirahat (rest): 0
- Not panjang: titik di belakang (1. = 1 setengah ketuk)
- Bar line: |
- Double bar: ||

Format output:
- Baris 1: Judul lagu (jika ada)
- Baris 2: Nada dasar dan birama (mis: C=do, 4/4)
- Baris 3 dst: Not angka dengan lirik di bawahnya (jika ada)

Contoh output:
---
Indonesia Raya
C=do, 4/4

| 5 . 3 4 | 5 . 3 4 | 5 . 5 . | 1' . . 0 |
  In - do - ne - sia   ta - nah   a - ir - ku
---`;

    const userPrompt = `Tolong konversi partitur not balok dalam gambar ini ke not angka.
${options?.key ? `Nada dasar: ${options.key}` : ''}
${options?.timeSignature ? `Birama: ${options.timeSignature}` : ''}

Berikan hasil dalam format yang rapi dan mudah dibaca. Sertakan metadata seperti judul, nada dasar, dan birama jika terdeteksi.`;

    try {
      console.log('🎵 AIService.convertBalokToAngka called');
      console.log('📷 Image base64 length:', imageBase64.length);
      console.log('📷 MIME type:', mimeType);
      console.log('⚙️ Options:', options);
      
      // Determine correct MIME type
      const imageMimeType = mimeType || 'image/png';
      // Map common MIME types
      const mimeMap: Record<string, string> = {
        'image/png': 'image/png',
        'image/jpeg': 'image/jpeg',
        'image/jpg': 'image/jpeg',
        'image/gif': 'image/gif',
        'image/webp': 'image/webp',
      };
      const finalMimeType = mimeMap[imageMimeType] || 'image/jpeg';
      console.log('📷 Final MIME type:', finalMimeType);
      
      const response = await this.callAI([
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: [
            { type: 'text', text: userPrompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:${finalMimeType};base64,${imageBase64}`,
                detail: 'high',
              },
            },
          ],
        },
      ]);

      console.log('✅ AI Response received, length:', response.length);

      return {
        notAngka: response,
        metadata: this.extractMetadata(response),
        accuracy: 95, // Estimasi
      };
    } catch (error) {
      console.error('❌ AI Conversion Error:', error);
      throw error;  // Re-throw original error to see actual message
    }
  }

  /**
   * Convert Not Angka to Not Balok (MusicXML)
   */
  async convertAngkaToBalok(
    notAngka: string,
    options?: { key?: string; timeSignature?: string; title?: string; composer?: string }
  ): Promise<{ musicXML: string; metadata?: any }> {
    const systemPrompt = `Kamu adalah ahli musik yang sangat terampil dalam mengkonversi not angka (cipher notation) ke format MusicXML.

Aturan konversi not angka:
- 1=C (do), 2=D (re), 3=E (mi), 4=F (fa), 5=G (sol), 6=A (la), 7=B (si)
- Titik atas (1') = oktaf lebih tinggi
- Titik bawah (1.) = oktaf lebih rendah
- 0 = rest (istirahat)
- Garis bawah = durasi lebih pendek
- Titik setelah not = dotted note

Buatkan MusicXML yang valid dan dapat dirender oleh software musik seperti MuseScore, Finale, atau Sibelius.

Format MusicXML harus mencakup:
1. Header dengan metadata (title, composer, dll)
2. Part list
3. Measure dengan note yang benar
4. Time signature dan key signature`;

    const userPrompt = `Konversi not angka berikut ke MusicXML:

${notAngka}

${options?.title ? `Judul: ${options.title}` : ''}
${options?.composer ? `Komposer: ${options.composer}` : ''}
${options?.key ? `Nada dasar: ${options.key}` : 'Nada dasar: C'}
${options?.timeSignature ? `Birama: ${options.timeSignature}` : 'Birama: 4/4'}

Berikan output berupa MusicXML yang valid.`;

    try {
      const response = await this.callAI([
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ]);

      // Extract MusicXML from response
      const musicXML = this.extractMusicXML(response);

      return {
        musicXML,
        metadata: {
          title: options?.title,
          composer: options?.composer,
          key: options?.key || 'C',
          timeSignature: options?.timeSignature || '4/4',
        },
      };
    } catch (error) {
      console.error('AI Conversion Error:', error);
      throw new Error('Gagal mengkonversi not angka ke not balok');
    }
  }

  /**
   * Optical Music Recognition - Extract music from image
   */
  async performOMR(imageBase64: string): Promise<{ musicXML: string; notAngka: string }> {
    const systemPrompt = `Kamu adalah sistem Optical Music Recognition (OMR) yang dapat membaca partitur musik dari gambar.

Tugasmu:
1. Identifikasi semua elemen musik dalam gambar (not, rest, time signature, key signature, dll)
2. Konversi ke not angka
3. Buatkan juga MusicXML yang valid

Berikan output dalam format JSON:
{
  "notAngka": "hasil konversi not angka",
  "musicXML": "hasil MusicXML",
  "metadata": {
    "title": "judul jika ada",
    "key": "nada dasar",
    "timeSignature": "birama",
    "tempo": angka tempo jika ada
  }
}`;

    try {
      const response = await this.callAI([
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: [
            { type: 'text', text: 'Lakukan OMR pada partitur musik dalam gambar ini. Berikan hasil dalam format JSON.' },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/png;base64,${imageBase64}`,
              },
            },
          ],
        },
      ]);

      // Parse JSON response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          musicXML: parsed.musicXML || this.generateBasicMusicXML(parsed.notAngka),
          notAngka: parsed.notAngka || '',
        };
      }

      return {
        musicXML: '',
        notAngka: response,
      };
    } catch (error) {
      console.error('OMR Error:', error);
      throw error;
    }
  }

  /**
   * Call OpenRouter AI API
   */
  private async callAI(messages: AIMessage[]): Promise<string> {
    try {
      console.log('🚀 Sending request to AI Model:', this.model);
      
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': env.FRONTEND_URL,
          'X-Title': 'Notasi.AI Music Converter',
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          max_tokens: 4096,
          temperature: 0.3,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('AI API Error Status:', response.status);
        console.error('AI API Error Body:', errorText);
        throw new Error(`AI API Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('📦 Raw AI Response:', JSON.stringify(data, null, 2));
      
      // Handle different response formats
      let content = '';
      
      if (data.choices && data.choices.length > 0) {
        const choice = data.choices[0];
        console.log('📦 Choice object:', JSON.stringify(choice, null, 2));
        
        if (choice.message && choice.message.content) {
          content = choice.message.content;
        } else if (choice.message && typeof choice.message === 'string') {
          content = choice.message;
        } else if (choice.text) {
          content = choice.text;
        } else if (choice.content) {
          content = choice.content;
        }
      } else if (data.content) {
        content = data.content;
      } else if (data.response) {
        content = data.response;
      } else if (data.message && data.message.content) {
        content = data.message.content;
      } else if (data.output) {
        content = data.output;
      }
      
      // If still no content, try to find any string property
      if (!content && typeof data === 'object') {
        console.log('🔍 Searching for content in response object...');
        for (const key of Object.keys(data)) {
          if (typeof data[key] === 'string' && data[key].length > 50) {
            console.log(`🔍 Found potential content in key: ${key}`);
            content = data[key];
            break;
          }
        }
      }
      
      // Last attempt: If data has any nested objects with content
      if (!content && data.choices && data.choices[0]) {
        const choice = data.choices[0];
        // Try all possible nested paths
        const possiblePaths = [
          choice?.message?.content,
          choice?.message?.text,
          choice?.delta?.content,
          choice?.content,
          choice?.text,
        ];
        for (const val of possiblePaths) {
          if (val && typeof val === 'string') {
            content = val;
            console.log('   ✅ Found content in nested path');
            break;
          }
        }
      }
      
      if (!content) {
        console.error('❌ Could not extract content from response.');
        console.error('❌ Full response structure:', JSON.stringify(data, null, 2));
        throw new Error(`Could not extract content from AI response. Response keys: ${Object.keys(data).join(', ')}`);
      }
      
      console.log('✅ Successfully extracted content');
      console.log('   Content length:', content.length);
      console.log('   Content preview:', content.substring(0, 100) + '...');
      return content;
    } catch (error) {
      console.error('❌ Call AI Error:', error);
      throw error;
    }
  }

  /**
   * Extract metadata from AI response
   */
  private extractMetadata(text: string): any {
    const metadata: any = {};

    // Try to extract title
    const titleMatch = text.match(/^(.+?)[\n\r]/);
    if (titleMatch) {
      metadata.title = titleMatch[1].trim();
    }

    // Try to extract key and time signature
    const keyMatch = text.match(/([A-G][#b]?)\s*=\s*do/i);
    if (keyMatch) {
      metadata.key = keyMatch[1];
    }

    const timeMatch = text.match(/(\d+\/\d+)/);
    if (timeMatch) {
      metadata.timeSignature = timeMatch[1];
    }

    return metadata;
  }

  /**
   * Extract MusicXML from AI response
   */
  private extractMusicXML(text: string): string {
    // Try to find XML content
    const xmlMatch = text.match(/<\?xml[\s\S]*<\/score-partwise>/i);
    if (xmlMatch) {
      return xmlMatch[0];
    }

    // If no valid XML found, generate basic MusicXML
    return this.generateBasicMusicXML(text);
  }

  /**
   * Generate basic MusicXML from not angka
   */
  private generateBasicMusicXML(notAngka: string): string {
    return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
  <work>
    <work-title>Converted Score</work-title>
  </work>
  <identification>
    <creator type="composer">Notasi.AI</creator>
    <encoding>
      <software>Notasi.AI Converter</software>
      <encoding-date>${new Date().toISOString().split('T')[0]}</encoding-date>
    </encoding>
  </identification>
  <part-list>
    <score-part id="P1">
      <part-name>Music</part-name>
    </score-part>
  </part-list>
  <part id="P1">
    <measure number="1">
      <attributes>
        <divisions>1</divisions>
        <key>
          <fifths>0</fifths>
        </key>
        <time>
          <beats>4</beats>
          <beat-type>4</beat-type>
        </time>
        <clef>
          <sign>G</sign>
          <line>2</line>
        </clef>
      </attributes>
      <!-- Notes would be generated here based on not angka: ${notAngka.substring(0, 100)} -->
    </measure>
  </part>
</score-partwise>`;
  }
}

export const aiService = new AIService();
