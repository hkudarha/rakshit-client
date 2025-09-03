import React, { useState } from 'react';
import { Copy, Share2, Gift, Users, Star, CheckCircle } from 'lucide-react';
import { useSelector } from 'react-redux';

const ReferEarn = () => {

  const userInfo = useSelector(store => store?.user)
  const userId = userInfo?.user?.userId;

  const [copied, setCopied] = useState(false);
  const referralLink = `${window.location.origin}/register?ref=${userId}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join me and earn rewards!',
        text: 'Sign up using my referral link and we both get amazing rewards!',
        url: referralLink,
      });
    } else {
      handleCopyLink();
    }
  };

  const rewards = [
    { icon: Gift, title: '$50 Bonus', description: 'For each successful referral' },
    { icon: Star, title: 'Premium Access', description: '30 days free premium features' },
    { icon: Users, title: 'Team Benefits', description: 'Unlock exclusive team perks' }
  ];

  const steps = [
    { step: 1, title: 'Share Your Link', description: 'Send your unique referral link to friends' },
    { step: 2, title: 'Friend Signs Up', description: 'They create an account using your link' },
    { step: 3, title: 'Both Earn Rewards', description: 'You both get amazing bonuses instantly!' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#27bfe9] via-[#8f86a1] to-[#248398] p-4 rounded-2xl">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
            <Gift className="w-10 h-10 text-yellow-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Refer & <span className="text-yellow-300">Earn</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Share the love and earn incredible rewards! Invite your friends and both of you get amazing bonuses.
          </p>
        </div>

        {/* Referral Link Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mb-12 border border-white/20 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Your Referral Link</h2>
            <p className="text-white/80">Share this link with your friends</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <div className="flex-1 bg-white/20 rounded-xl p-4 backdrop-blur-sm border border-white/30">
              <p className="text-white font-mono text-sm break-all">{referralLink}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-white/80 text-sm">
              Your referral code: <span className="font-mono font-bold text-yellow-300">{userId}</span>
            </p>
          </div>
        </div>

        {/* Rewards Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Amazing Rewards Await</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {rewards.map((reward, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4 mx-auto">
                  <reward.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white text-center mb-2">{reward.title}</h3>
                <p className="text-white/80 text-center">{reward.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white text-center mb-8">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-white text-purple-600 rounded-full font-bold text-xl mb-4 mx-auto shadow-lg">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-white/80">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Dashboard */}
        {/* <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl mb-12">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Your Referral Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-1">12</div>
              <div className="text-white/80 text-sm">Total Referrals</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-300 mb-1">8</div>
              <div className="text-white/80 text-sm">Successful</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-300 mb-1">$400</div>
              <div className="text-white/80 text-sm">Earned</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-300 mb-1">Gold</div>
              <div className="text-white/80 text-sm">Tier Status</div>
            </div>
          </div>
        </div> */}

        {/* CTA Section */}
        <div className="text-center pb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Start Earning?</h2>
          <p className="text-white/80 mb-6">The more you share, the more you earn. Start inviting friends today!</p>
          <button
            onClick={handleShare}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2"
          >
            Start Sharing Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReferEarn;